import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

const Events = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-primary py-16 text-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalendarDays className="h-14 w-14 text-spiritual-gold mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            సీతారామ బ్రాహ్మణ నిత్య అన్నదాన సత్రంలో సీతారాముల పట్టాభిషేక చిత్రపట ఆవిష్కరణ
          </h1>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Event Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 rounded-2xl overflow-hidden shadow-soft max-w-3xl mx-auto"
          >
            <img
              src="/photos/WhatsApp Image 2026-01-03 at 11.20.01 PM (1).jpeg"
              alt="సీతారాముల పట్టాభిషేక చిత్రపట ఆవిష్కరణ కార్యక్రమం"
              className="w-full h-[400px] object-cover"
              loading="lazy"
            />
              </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="spiritual-card space-y-6"
          >
            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed text-base md:text-lg mb-6">
                <strong className="text-primary text-xl">అన్నదానం మహాదానం</strong> అని రాష్ట్ర ప్రభుత్వ ప్రోటోకాల్ అధికారి, ముఖ్యమంత్రి సలహాదారులు శ్రీ హార్కర వేణుగోపాల రావు గారు పేర్కొన్నారు.
              </p>

              <p className="text-foreground leading-relaxed text-base md:text-lg mb-6">
                <strong className="text-primary">మీకు అంతా మంచే జరుగుతుంది</strong> అని ఎమ్మెల్సీ శ్రీ యాదవ రెడ్డి గారు,
                <strong className="text-primary"> అలుపెరగని బండారు వారి ఆలోచనల్లో అన్ని విజయాలే</strong> అని శ్రీ పీవీ ప్రభాకర రావు గారు కొనియాడారు.
              </p>

              <p className="text-foreground leading-relaxed text-base md:text-lg mb-6">
                ప్రజ్ఞాపూర్–రిమ్మనగూడా రాజీవ్ రహదారి పైన నెలకొల్పిన సీతారామ అన్నదాన సత్రంలో సీతారాముల పట్టాభిషేకం చిత్రపట ఆవిష్కరణ కార్యక్రమం ఘనంగా జరిగింది. ఈ సందర్భంగా ఇదే సత్రంలో ఏర్పాటు చేసిన మరో వైశ్య అన్నదాన విభాగాన్ని రాష్ట్ర ప్రభుత్వ ప్రోటోకాల్ అధికారి మరియు ముఖ్యమంత్రి సలహాదారు శ్రీ హార్కర వేణుగోపాల రావు గారు, ఎమ్మెల్సీ శ్రీ యాదవ రెడ్డి గారు, పీవీ తనయులు శ్రీ పీవీ ప్రభాకర రావు గారు వరుసగా ప్రారంభించారు.
              </p>

              <p className="text-foreground leading-relaxed text-base md:text-lg mb-6">
                ఈ సందర్భంగా ఎమ్మెల్సీ యాదవ రెడ్డి గారు మాట్లాడుతూ, రాజీవ్ రహదారి పైన బ్రాహ్మణులకు మాత్రమే కాకుండా వైశ్యులకు కూడా భోజనం అందించడం ఎంతో సహసోపేతమైన కార్యమని, బండారు రాంప్రసాద్ రావు గారు తన మనసులో ఆలోచనను కార్యరూపంలోకి తీసుకువచ్చే శక్తివంతుడని అన్నారు.
              </p>

              <p className="text-foreground leading-relaxed text-base md:text-lg mb-6">
                అనంతరం హార్కర వేణుగోపాల రావు గారు మాట్లాడుతూ, రహదారి పైన స్వచ్ఛమైన బ్రాహ్మణ భోజనం అందిస్తున్నారనే విషయం తెలుసుకొని వచ్చానని, కానీ ఇంత పెద్ద విశాల స్థలంలో దూర ప్రాంతాల నుంచి వచ్చే బ్రాహ్మణ బంధువులకు భోజనం అందించడం నిజంగా అభినందనీయమని తెలిపారు. శుచిసుబ్రతతో ఇంతటి మహాయజ్ఞానికి పూనుకున్న సంస్థ డైరెక్టర్లకు పేరు పేరున అభినందనలు తెలిపారు.
              </p>

              <p className="text-foreground leading-relaxed text-base md:text-lg mb-6">
                ఇక పీవీ ప్రభాకర రావు గారు మాట్లాడుతూ, సీతారామ అన్నదాన సత్రం ప్రారంభ రోజున తాను హాజరయ్యానని, ఆరు నెలల తరువాత మళ్లీ ఈ కార్యక్రమానికి రావడం ఆనందంగా ఉందన్నారు. నిత్య అన్నదాన సత్రం రోజురోజుకు అభివృద్ధి చెందుతూ ఎంతో మంది ఆకలిని తీర్చడం ప్రశంసనీయమని చెప్పారు. మౌలిక సదుపాయాల కల్పనలో తన వంతు సహాయం ఎల్లకాలం ఉంటుందని హామీ ఇచ్చారు. ఒక గొప్ప పని గురించి ఆలోచించడం ఒకెత్తయితే, దానిని కార్యరూపంలోకి తీసుకురావడంలో సత్రం డైరెక్టర్ల ఆత్మవిశ్వాసం మరింత గొప్పదని తెలిపారు. ముఖ్యంగా బండారు రాంప్రసాద్ రావు గారు ఏ పనిపై దృష్టి పెట్టినా దాన్ని విజయవంతం చేసే సంకల్ప బలం కలిగిన వ్యక్తి అని అభినందించారు.
              </p>

              <p className="text-foreground leading-relaxed text-base md:text-lg mb-6">
                ఉదయం 9 గంటలకు ప్రారంభమైన ఈ కార్యక్రమం సాయంత్రం 3 గంటల వరకు కొనసాగింది. ఈ కార్యక్రమంలో గజ్వేల్ మున్సిపల్ మాజీ ఛైర్మెన్ శ్రీ ఎన్.సి. రాజమౌళి గుప్తా, ఉప్పలమెట్టయ్య గుప్తా, ప్రజ్ఞాపూర్ మాజీ సర్పంచ్ బండారు రామ్మోహన్ రావు, లయన్స్ క్లబ్ సీనియర్ సభ్యుడు బండారు రాంఫణిదర్ రావు, నంగునూరి సత్యనారాయణ గుప్తా, శివకుమార్, బిక్షపతి, సూర ఆంజనేయులు గుప్తా, చంద నాగభూషణం గుప్తా, మణిగండ్ల కిష్టయ్య గుప్తా, శ్యామ్ సుందర్ గారు, గజ్వేల్ ప్రెస్ క్లబ్ అధ్యక్షుడు సురేందర్, రిమ్మనగూడా సర్పంచ్ శ్రీ కరుణాకర్, రిమ్మనగూడా ప్రముఖులు బాచిన కోటేశ్వర రావు, కృష్ణమోహన్ తదితరులు పాల్గొన్నారు.
              </p>

              <p className="text-foreground leading-relaxed text-base md:text-lg mb-6">
                మొదటగా సీతారామ అన్నదాన క్షేత్రం డైరెక్టర్ శ్రీ బొప్పరాజు అశోక్ గారు సీతారాముల చిత్రపటానికి పూలమాల వేసి కార్యక్రమాన్ని ప్రారంభించారు. అనంతరం డైరెక్టర్లు శ్రీ నేదునూరు రాజేంద్ర ప్రసాద్ గారు, శ్రీ బాకరాజు హన్మంత రావు గారు అతిథులకు స్వాగతం పలికి సన్మానించారు. మరో డైరెక్టర్ శ్రీ కులకర్ణి వెంకటరావు శర్మ గారు సంపూర్ణ పూజాదికాలు నిర్వహించారు.
              </p>

              <p className="text-foreground leading-relaxed text-base md:text-lg">
                ఈ కార్యక్రమంలో బండారు శైలజా ప్రసాద్, నేదునూరు సునంద గారు, బాకరాజు సరళ గారు, కులకర్ణి లావణ్య గారు కూడా పాల్గొన్నారు. సభ అనంతరం సీతారామ అన్నదాన సత్రం మేనేజర్ వొల్లాల రమేష్ బాబును డైరెక్టర్లు ఘనంగా సత్కరించారు.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Events;
