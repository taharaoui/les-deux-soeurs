import type { Metadata } from 'next';
import Header from '@/components/ui/Header';
import Footer from '@/components/sections/Footer';
import FloatingPetals from '@/components/animations/FloatingPetals';

export const metadata: Metadata = {
  title: 'Conditions Générales de Vente - Les Deux Soeurs',
};

export default function CGVPage() {
  return (
    <main className="relative min-h-screen">
      <FloatingPetals />
      <Header />
      
      <div className="relative z-10 py-24 bg-bg">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-display font-bold gradient-text mb-12">
              Conditions Générales de Vente
            </h1>

            <div className="prose prose-lg max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-text mb-4">1. Objet</h2>
                <p className="text-muted leading-relaxed">
                  Les présentes conditions générales de vente (CGV) régissent les relations contractuelles
                  entre Les Deux Sœurs et ses clients dans le cadre de la vente de décorations de ballons
                  et services associés.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text mb-4">2. Commandes</h2>
                <p className="text-muted leading-relaxed">
                  Toute commande implique l'acceptation sans réserve des présentes CGV. Les commandes peuvent
                  être passées par téléphone, email ou via le formulaire de contact. Une confirmation de commande
                  sera envoyée par email.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text mb-4">3. Prix et Paiement</h2>
                <p className="text-muted leading-relaxed">
                  Les prix sont indiqués en euros TTC. Un acompte de 30% est demandé à la confirmation de commande.
                  Le solde est à régler avant ou lors de la livraison. Modes de paiement acceptés : virement bancaire,
                  espèces, carte bancaire.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text mb-4">4. Livraison et Installation</h2>
                <p className="text-muted leading-relaxed">
                  La livraison et l'installation sont comprises dans la région parisienne. Des frais supplémentaires
                  peuvent s'appliquer pour les déplacements en dehors de cette zone. Les ballons sont installés
                  quelques heures avant l'événement pour garantir une fraîcheur optimale.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text mb-4">5. Annulation</h2>
                <p className="text-muted leading-relaxed">
                  Toute annulation doit être notifiée par écrit. En cas d'annulation moins de 7 jours avant
                  l'événement, l'acompte reste acquis. En cas d'annulation moins de 48h avant, la totalité
                  du montant reste due.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text mb-4">6. Garantie</h2>
                <p className="text-muted leading-relaxed">
                  Nous garantissons la qualité premium de nos ballons et notre service. En cas de problème,
                  nous nous engageons à trouver une solution rapide et satisfaisante.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text mb-4">7. Contact</h2>
                <p className="text-muted leading-relaxed">
                  Pour toute question concernant nos CGV : contact@lesdeuxsoeurs.fr
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
