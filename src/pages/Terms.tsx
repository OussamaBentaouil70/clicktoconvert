import LegalPage, { Todo, type LegalSection } from '../components/LegalPage'
import { contact } from '../content/site'

const sections: LegalSection[] = [
  {
    title: 'Mentions légales',
    body: (
      <>
        <p>
          <strong>Éditeur</strong> : <Todo>raison sociale et forme juridique</Todo>, exploitant la marque ClicToConvert, au capital de{' '}
          <Todo>capital social</Todo>, siège : <Todo>adresse</Todo>, RC <Todo>ville et numéro</Todo>, ICE <Todo>numéro</Todo>, IF{' '}
          <Todo>identifiant fiscal</Todo>.
        </p>
        <p>
          <strong>Directeur de la publication</strong> : <Todo>nom</Todo>. <strong>Contact</strong> :{' '}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>, <a href={contact.phoneHref}>{contact.phone}</a>.
        </p>
        <p>
          <strong>Hébergeur</strong> : Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis (cloudflare.com).
        </p>
      </>
    ),
  },
  {
    title: 'Objet',
    body: (
      <p>
        Les présentes conditions générales d’utilisation (CGU) encadrent l’accès au site clictoconvert.com et son utilisation. En naviguant sur le site, vous
        les acceptez.
      </p>
    ),
  },
  {
    title: 'Accès au site',
    body: (
      <p>
        Le site est accessible gratuitement. ClicToConvert peut en suspendre l’accès, notamment pour maintenance, sans que cela ouvre droit à une
        indemnité. Les frais de connexion restent à votre charge.
      </p>
    ),
  },
  {
    title: 'Contenu et informations',
    body: (
      <p>
        Les informations publiées sur le site, y compris les articles de blog, sont fournies à titre indicatif. Elles ne constituent pas une offre
        contractuelle : chaque prestation fait l’objet d’un devis ou d’un contrat distinct.
      </p>
    ),
  },
  {
    title: 'Propriété intellectuelle',
    body: (
      <p>
        Les textes, logos, visuels et la structure du site sont protégés par la loi n° 2-00 relative aux droits d’auteur et droits voisins. Toute
        reproduction, totale ou partielle, sans autorisation écrite de ClicToConvert est interdite. Les marques citées (Google, Meta, LinkedIn,
        TikTok, Snapchat, X) appartiennent à leurs titulaires respectifs.
      </p>
    ),
  },
  {
    title: 'Formulaires',
    body: (
      <p>
        En utilisant un formulaire du site, vous vous engagez à fournir des informations exactes et à ne pas envoyer de contenu illicite ou de messages
        non sollicités. Les données envoyées sont traitées conformément à notre{' '}
        <a href="/politique-de-confidentialite/">politique de confidentialité</a>.
      </p>
    ),
  },
  {
    title: 'Liens externes',
    body: (
      <p>
        Le site contient des liens vers d’autres sites, notamment nos réseaux sociaux et WhatsApp. ClicToConvert n’est pas responsable de leur contenu
        ni de leurs pratiques en matière de données.
      </p>
    ),
  },
  {
    title: 'Responsabilité',
    body: (
      <p>
        ClicToConvert s’efforce d’assurer l’exactitude des informations publiées et le bon fonctionnement du site, sans pouvoir garantir l’absence
        d’erreur ou d’interruption. Sa responsabilité ne saurait être engagée pour un dommage indirect résultant de l’utilisation du site.
      </p>
    ),
  },
  {
    title: 'Droit applicable',
    body: (
      <p>
        Les présentes CGU sont régies par le droit marocain. À défaut d’accord amiable, tout litige relève des tribunaux compétents de{' '}
        <Todo>ville</Todo>.
      </p>
    ),
  },
]

export default function Terms() {
  return (
    <LegalPage
      title="Conditions générales d’utilisation"
      crumb="CGU"
      updated="25 décembre 2026"
      intro={<p>Ces conditions s’appliquent à toute personne qui consulte clictoconvert.com.</p>}
      sections={sections}
    />
  )
}
