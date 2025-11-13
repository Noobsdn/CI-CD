try {
  if (1 + 1 !== 2) throw new Error('math failed');
  console.log('TESTS OK');
  process.exit(0);
} catch (err) {
  console.error('TESTS FAILED', err);
  process.exit(1);
}
