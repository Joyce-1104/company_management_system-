const db = require("../config/db");

async function createCompany(profile) {
  const q = `INSERT INTO company_profile 
    (owner_id, company_name, address, city, state, country, postal_code, website, logo_url, banner_url, industry, founded_date, description, social_links)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
    RETURNING *`;

  const vals = [
    profile.owner_id,
    profile.company_name,
    profile.address,
    profile.city,
    profile.state,
    profile.country,
    profile.postal_code,
    profile.website,
    profile.logo_url,
    profile.banner_url,
    profile.industry,
    profile.founded_date,
    profile.description,
    profile.social_links
  ];

  const res = await db.query(q, vals);
  return res.rows[0];
}

module.exports = { createCompany };
