import MainLayout from "../layouts/MainLayout";

function LandingPage() {
  return (
    <MainLayout>
      <section className="flex min-h-[80vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-yellow-400">
            Welcome to DharoHive
          </h1>

          <p className="mt-6 text-xl text-gray-300">
            Your Virtual 3D Museum Experience
          </p>
        </div>
      </section>
    </MainLayout>
  );
}

export default LandingPage;