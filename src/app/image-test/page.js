export default function ImageTest() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Image Test</h1>
      <img 
        src="/images/watch.png" 
        alt="Watch" 
        width="200" 
        height="200"
        style={{ border: '1px solid #ccc' }}
      />
      <p>If you can see this image, then the images are working correctly.</p>
    </div>
  );
}