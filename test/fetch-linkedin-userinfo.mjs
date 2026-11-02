import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

async function getMyPersonUrn() {
  const token = process.env.LINKEDIN_ACCESS_TOKEN;
  console.log("Checking token:", token?.slice(0, 15) + "...");

  const res = await fetch("https://api.linkedin.com/v2/userinfo", {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok) {
    console.error(`Status ${res.status}:`, await res.text());
    return;
  }

  const data = await res.json();
  console.log("\n🎉 SUCCESS! LinkedIn User Profile Retrieved:");
  console.log("Name:", data.name);
  console.log("Sub ID:", data.sub);
  console.log(`\nYour exact Person URN is:\nLINKEDIN_PERSON_URN=urn:li:person:${data.sub}`);
}

getMyPersonUrn().catch(console.error);
