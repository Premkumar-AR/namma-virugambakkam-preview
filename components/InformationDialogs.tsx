import type { Language } from "@/lib/content"

export function InformationDialogs({ lang }: { lang: Language }) {
  const en = lang === "en"
  const dialogs = [
    { id: "service-preview", title: en ? "Website preview" : "இணையதள முன்னோட்டம்", content: en ? "Complaint submission, feedback and tracking are not connected in this preview. Please do not enter personal information." : "புகார் பதிவு, கருத்து அனுப்புதல் மற்றும் புகார் நிலை சேவைகள் இந்த முன்னோட்டத்தில் இணைக்கப்படவில்லை. தனிப்பட்ட தகவல்களை உள்ளிட வேண்டாம்." },
    { id: "about-mla", title: en ? "Our representative" : "எங்கள் பிரதிநிதி", content: en ? "R. Sabarinathan · Virugambakkam. Confirmed office details and the full public profile will be published after verification." : "ஆர். சபரிநாதன் · விருகம்பாக்கம். அலுவலக உறுதிப்பாட்டுக்குப் பிறகு முழுமையான விவரங்கள் இங்கே வெளியிடப்படும்." },
    { id: "privacy", title: en ? "Privacy" : "தனியுரிமை", content: en ? "No complaint or feedback information is collected by this preview. Office contact, data retention and deletion procedures will be confirmed before services launch." : "இந்த முன்னோட்டத்தில் புகார் அல்லது கருத்துத் தகவல்கள் சேகரிக்கப்படுவதில்லை. சேவைகள் தொடங்குவதற்கு முன் அலுவலகத் தொடர்பு மற்றும் தகவல் பாதுகாப்பு நடைமுறைகள் உறுதிசெய்யப்படும்." },
    { id: "terms", title: en ? "Terms of use" : "பயன்பாட்டு விதிமுறைகள்", content: en ? "Illustrative photographs and example entries are design content, not verified records of completed work. This website is not an emergency service." : "மாதிரிப் புகைப்படங்களும் பதிவுகளும் வடிவமைப்பு விளக்கங்களே; உறுதிசெய்யப்பட்ட சாதனைகளின் பதிவுகள் அல்ல. இந்த இணையதளம் அவசரச் சேவை அல்ல." },
  ]
  return <>{dialogs.map(dialog => <dialog key={dialog.id} id={dialog.id} className="nv-dialog" aria-labelledby={`${dialog.id}-title`}>
    <button className="nv-dialog-close" type="button" data-dialog-close aria-label={en ? "Close" : "மூடுக"}>×</button>
    <h2 id={`${dialog.id}-title`}>{dialog.title}</h2>
    <p className="nv-body">{dialog.content}</p>
  </dialog>)}</>
}
