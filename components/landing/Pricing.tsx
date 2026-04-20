export default function Pricing() {
  return (
    <section id="pricing" className="px-8 py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <h3 className="text-3xl font-bold">Simple Pricing</h3>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <div className="p-6 bg-white border rounded-xl">
            <h4 className="font-semibold">Free</h4>
            <p className="text-gray-600 mt-2">1 resume generation</p>
            <p className="mt-4 font-bold">$0</p>
          </div>

          <div className="p-6 bg-white border rounded-xl">
            <h4 className="font-semibold">Pro</h4>
            <p className="text-gray-600 mt-2">
              Unlimited resumes + ATS tools
            </p>
            <p className="mt-4 font-bold">$9/month</p>
          </div>
        </div>
      </div>
    </section>
  );
}