import request from 'supertest';
import { sign } from 'jsonwebtoken';
import { app } from '../src/app';
import { UserModel } from '../src/models/User';
import { ListingModel } from '../src/models/Listing';
import { env } from '../src/config/env';
import { shouldSkipDbTests } from './skipDb';

/**
 * GET /api/listings/:id is unauthenticated. It used to do a bare findById, so
 * unpublished listings were readable by anyone holding the id.
 */
describe('listing visibility', () => {
  let agentToken: string;
  let otherToken: string;
  let adminToken: string;
  let agentId: string;

  beforeEach(async () => {
    if (shouldSkipDbTests()) return;

    const agent = await UserModel.create({
      name: 'Agent',
      emailOrPhone: 'visibility-agent@example.com',
      password: 'secret123',
      role: 'agent',
      agentVerification: 'verified',
    });
    const other = await UserModel.create({
      name: 'Other',
      emailOrPhone: 'visibility-other@example.com',
      password: 'secret123',
      role: 'user',
    });
    const admin = await UserModel.create({
      name: 'Admin',
      emailOrPhone: 'visibility-admin@example.com',
      password: 'secret123',
      role: 'admin',
    });

    agentId = agent.id;
    agentToken = sign({ sub: agent.id, role: agent.role }, env.jwtSecret);
    otherToken = sign({ sub: other.id, role: other.role }, env.jwtSecret);
    adminToken = sign({ sub: admin.id, role: admin.role }, env.jwtSecret);
  });

  async function createListing(status: string) {
    const listing = await ListingModel.create({
      title: `A ${status} listing`,
      price: 100000,
      currency: 'KES',
      status,
      agentId,
      location: { type: 'Point', coordinates: [36.8, -1.29] },
    });
    return String(listing._id);
  }

  it('serves a live listing to anonymous visitors', async () => {
    if (shouldSkipDbTests()) return;
    const id = await createListing('live');
    await request(app).get(`/api/listings/${id}`).expect(200);
  });

  it.each(['draft', 'pending_review', 'rejected', 'archived'])(
    'hides a %s listing from anonymous visitors',
    async (status) => {
      if (shouldSkipDbTests()) return;
      const id = await createListing(status);
      await request(app).get(`/api/listings/${id}`).expect(404);
    }
  );

  it('hides an unpublished listing from a different signed-in user', async () => {
    if (shouldSkipDbTests()) return;
    const id = await createListing('draft');
    await request(app)
      .get(`/api/listings/${id}`)
      .set('Authorization', `Bearer ${otherToken}`)
      .expect(404);
  });

  it('still shows the owning agent their own draft', async () => {
    if (shouldSkipDbTests()) return;
    const id = await createListing('draft');
    await request(app)
      .get(`/api/listings/${id}`)
      .set('Authorization', `Bearer ${agentToken}`)
      .expect(200);
  });

  it('still shows an admin an unpublished listing', async () => {
    if (shouldSkipDbTests()) return;
    const id = await createListing('pending_review');
    await request(app)
      .get(`/api/listings/${id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  });
});

describe('listing sitemap', () => {
  it('returns XML containing live listings only', async () => {
    if (shouldSkipDbTests()) return;

    const agent = await UserModel.create({
      name: 'Sitemap agent',
      emailOrPhone: 'sitemap-agent@example.com',
      password: 'secret123',
      role: 'agent',
      agentVerification: 'verified',
    });

    const live = await ListingModel.create({
      title: 'Live listing',
      price: 50000,
      currency: 'KES',
      status: 'live',
      agentId: agent.id,
      location: { type: 'Point', coordinates: [36.8, -1.29] },
    });
    const draft = await ListingModel.create({
      title: 'Draft listing',
      price: 50000,
      currency: 'KES',
      status: 'draft',
      agentId: agent.id,
      location: { type: 'Point', coordinates: [36.8, -1.29] },
    });

    const res = await request(app).get('/api/listings/sitemap.xml').expect(200);

    expect(res.headers['content-type']).toContain('application/xml');
    expect(res.text).toContain('<urlset');
    expect(res.text).toContain(`/listing/${String(live._id)}`);
    expect(res.text).not.toContain(`/listing/${String(draft._id)}`);
  });
});
