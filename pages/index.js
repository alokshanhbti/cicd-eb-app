export default function Home() {
  return (
    <div style={{ textAlign: 'center', paddingTop: '50px' }}>
      <h1>🚀 Hello from Next.js on AWS Elastic Beanstalk!</h1>
      <p>Deployed via CodePipeline & S3 Artifact Trigger</p>
    </div>
  );
}
