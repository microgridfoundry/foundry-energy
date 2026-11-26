/**
 * The Foundry's business model and the outcome it pays for, in one box.
 * Told in words, never prices (see CLAUDE.md). Shared by /how-we-work and
 * /impact so the wording stays identical; the caller sets the width.
 */
export default function PayingForOutcomes() {
  return (
    <div
      id="paying-for-outcomes"
      className="rounded-2xl bg-blue-600 text-white shadow-lg p-8 sm:p-10"
    >
      <p className="text-sm font-semibold uppercase tracking-wider text-blue-200 mb-2">
        Our business model
      </p>
      <h3 className="text-2xl sm:text-3xl font-bold mb-4">
        Paying for outcomes
      </h3>
      <p className="text-lg text-blue-50 mb-3">
        Impact investors and grant makers want clean energy to reach the
        communities that need it most. We deliver it, measure it in megawatt
        hours and report the benefit, so they pay for real outcomes: each
        megawatt hour of clean energy delivered to communities that have the
        most to gain.
      </p>
      <p className="text-lg text-blue-50">
        That funding keeps our costs down, so the communities we serve pay less
        and keep more of what their energy earns.
      </p>

      <div className="mt-8 pt-6 border-t border-white/25">
        <h4 className="text-xl font-bold mb-2">
          The outcome: clean energy where it matters most
        </h4>
        <p className="text-blue-50">
          Megawatt hours of clean, locally generated energy delivered to
          communities that have the most to gain, often left out of the energy
          transition.
        </p>
      </div>
    </div>
  );
}
