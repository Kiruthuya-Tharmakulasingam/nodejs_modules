const dns = require('dns');

// 1. Lookup IP of domain
dns.lookup('example.com', (err, address) => {
  console.log('Address:', address);
});

// 2. Resolve IPv4
dns.resolve4('example.com', (err, addresses) => {
  console.log('IPv4:', addresses);
});

// 3. Resolve MX records
dns.resolveMx('example.com', (err, addresses) => {
  console.log('MX:', addresses);
});

// 4. Reverse IP lookup
dns.reverse('8.8.8.8', (err, hostnames) => {
  console.log('Hostnames:', hostnames);
});

// 5. Lookup with options
dns.lookup('example.com', { family: 6 }, (err, address, family) => {
  console.log('IPv6:', address, family);
});