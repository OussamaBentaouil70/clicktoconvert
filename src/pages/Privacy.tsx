import LegalPage, { Todo, type LegalSection } from '../components/LegalPage'
import { contact } from '../content/site'
import { openCookieSettings } from '../components/cookies'

const mail = <a href={`mailto:${contact.email}`}>{contact.email}</a>

const sections: LegalSection[] = [
  {
    title: 'Responsable du traitement',
    body: (
      <>
        <p>
          Le responsable du traitement des données collectées sur clictoconvert.com est <Todo>raison sociale et forme juridique</Todo>, exploitant la
          marque ClicToConvert, dont le siège est situé <Todo>adresse du siège</Todo>, immatriculée au registre du commerce de <Todo>ville</Todo> sous le
          n° <Todo>RC</Todo>, ICE <Todo>numéro ICE</Todo>.
        </p>
        <p>Contact pour toute question relative à vos données : {mail} ou {contact.phone}.</p>
      </>
    ),
  },
  {
    title: 'Cadre légal',
    body: (
      <>
        <p>
          Les traitements décrits ici respectent la loi marocaine n° 09-08 relative à la protection des personnes physiques à l’égard du traitement
          des données à caractère personnel et, lorsque vous résidez dans l’Union européenne, le Règlement général sur la protection des données
          (RGPD, règlement UE 2016/679).
        </p>
        <p>
          Conformément à la loi 09-08, les traitements de ClicToConvert ont fait l’objet d’une déclaration ou d’une demande d’autorisation auprès de la
          Commission nationale de contrôle de la protection des données à caractère personnel (CNDP) : <Todo>numéro de récépissé CNDP</Todo>.
        </p>
      </>
    ),
  },
  {
    title: 'Données collectées et finalités',
    body: (
      <>
        <p>Nous collectons uniquement les données nécessaires aux usages suivants :</p>
        <ul>
          <li>
            <strong>Formulaires de contact</strong> : nom, adresse e-mail, numéro de téléphone (facultatif) et message. Finalité : répondre à votre
            demande et, le cas échéant, établir un devis. Base légale : vos démarches précontractuelles et notre intérêt légitime à répondre aux
            demandes reçues.
          </li>
          <li>
            <strong>Protection contre le spam</strong> : Cloudflare Turnstile analyse des signaux techniques de votre navigateur pour vérifier que le
            formulaire est envoyé par une personne. Base légale : notre intérêt légitime à sécuriser le site.
          </li>
          <li>
            <strong>Mesure d’audience et publicité</strong> : uniquement si vous l’acceptez dans le bandeau cookies (voir la section Cookies). Base légale :
            votre consentement.
          </li>
          <li>
            <strong>Appels et messages WhatsApp</strong> : lorsque vous nous appelez ou nous écrivez sur WhatsApp, votre numéro et vos échanges sont traités
            pour vous répondre.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Destinataires et sous-traitants',
    body: (
      <>
        <p>Vos données sont destinées à l’équipe ClicToConvert. Elles ne sont ni vendues ni louées. Nous faisons appel aux prestataires suivants :</p>
        <ul>
          <li>Cloudflare, Inc. : hébergement du site, vérification anti-spam (Turnstile) et transfert des e-mails adressés à contact@clictoconvert.com ;</li>
          <li>Google LLC (Gmail) : envoi des e-mails du formulaire et réception de vos messages dans notre boîte de réception ;</li>
          <li>Google : mesure d’audience et publicité via Google Tag Manager, seulement après votre accord.</li>
        </ul>
        <p>
          Certains de ces prestataires sont établis hors du Maroc et de l’Union européenne, notamment aux États-Unis. Ces transferts sont encadrés par les
          garanties prévues par leurs conditions (clauses contractuelles types de la Commission européenne) et, pour le Maroc, par les autorisations
          requises par la loi 09-08 <Todo>autorisation de transfert CNDP, le cas échéant</Todo>.
        </p>
      </>
    ),
  },
  {
    title: 'Durée de conservation',
    body: (
      <ul>
        <li>Messages reçus par formulaire, e-mail ou WhatsApp : 3 ans après notre dernier échange <Todo>confirmer cette durée</Todo>.</li>
        <li>Votre choix concernant les cookies : 6 mois, après quoi le bandeau vous est présenté de nouveau.</li>
        <li>Données de mesure d’audience : selon la durée paramétrée dans l’outil, au maximum 13 mois <Todo>confirmer le paramétrage Google Analytics</Todo>.</li>
      </ul>
    ),
  },
  {
    title: 'Vos droits',
    body: (
      <>
        <p>
          Vous disposez d’un droit d’accès, de rectification et d’opposition (loi 09-08) et, au titre du RGPD, d’un droit à l’effacement, à la limitation
          du traitement et à la portabilité de vos données. Vous pouvez retirer votre consentement aux cookies à tout moment.
        </p>
        <p>
          Pour exercer ces droits, écrivez à {mail} en précisant votre demande. Nous répondons dans un délai d’un mois. Vous pouvez également introduire
          une réclamation auprès de la CNDP (www.cndp.ma) ou, si vous résidez dans l’Union européenne, auprès de l’autorité de protection des données de
          votre pays.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    body: (
      <>
        <p>Lors de votre première visite, un bandeau vous permet d’accepter, de refuser ou de choisir les cookies par catégorie :</p>
        <ul>
          <li>
            <strong>Nécessaires</strong> : enregistrement de votre choix (stocké dans votre navigateur sous le nom « ctc-consent ») et sécurité des
            formulaires. Ils ne peuvent pas être désactivés.
          </li>
          <li>
            <strong>Mesure d’audience</strong> : statistiques de fréquentation via Google Tag Manager et les outils Google qu’il charge{' '}
            <Todo>liste exacte des balises du conteneur GTM-5NL5HQ76</Todo>.
          </li>
          <li><strong>Publicité</strong> : mesure de l’efficacité de nos campagnes publicitaires (par exemple Google Ads).</li>
        </ul>
        <p>
          Tant que vous n’avez pas donné votre accord, ces outils fonctionnent en mode « consentement refusé » et ne déposent pas de cookies de mesure ou de
          publicité.
        </p>
        <p>
          <button type="button" className="btn btn--outline" onClick={openCookieSettings}>Modifier mes choix de cookies</button>
        </p>
      </>
    ),
  },
  {
    title: 'Sécurité',
    body: (
      <p>
        Le site est servi exclusivement en HTTPS. Les messages des formulaires ne sont pas stockés sur le site : ils sont transmis directement par e-mail à
        notre équipe.
      </p>
    ),
  },
  {
    title: 'Modification de cette politique',
    body: <p>Nous pouvons mettre à jour cette politique. La date de dernière mise à jour figure en haut de la page.</p>,
  },
]

export default function Privacy() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      crumb="Politique de confidentialité"
      updated="25 décembre 2026"
      intro={<p>Cette page explique quelles données personnelles ClicToConvert collecte sur clictoconvert.com, pourquoi, et comment exercer vos droits.</p>}
      sections={sections}
    />
  )
}
