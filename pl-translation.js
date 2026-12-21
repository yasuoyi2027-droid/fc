(function () {
  const originalNumberLocale = Number.prototype.toLocaleString;
  Number.prototype.toLocaleString = function (locale, options) {
    if (locale === "pt-PT" || locale === "pt-BR") locale = "es-AR";
    if (options && options.currency === "EUR") options = { ...options, currency: "ARS" };
    return originalNumberLocale.call(this, locale, options);
  };
  const NativeNumberFormat = Intl.NumberFormat;
  Intl.NumberFormat = function (locale, options) {
    if (locale === "pt-PT" || locale === "pt-BR") locale = "es-AR";
    if (options && options.currency === "EUR") options = { ...options, currency: "ARS" };
    return new NativeNumberFormat(locale, options);
  };
  Intl.NumberFormat.prototype = NativeNumberFormat.prototype;
  const translations = {
    "Cliente Meta": "Cliente Meta",
    "Parabéns!": "¡Felicitaciones!",
    "PARABÉNS!": "¡FELICITACIONES!",
    "Qual é a tua faixa etária?": "¿Cuál es tu rango de edad?",
    "Questionário de elegibilidade": "Cuestionario de elegibilidad",
    "A verificar o teu perfil...": "Verificando tu perfil...",
    "Perfil elegível!": "¡Perfil elegible!",
    "Levantamento disponível por tempo limitado": "Retiro disponible por tiempo limitado",
    "Levantar agora": "Retirar ahora",
    "Perguntas Frequentes": "Preguntas Frecuentes",
    "Vaga garantida": "Lugar garantizado",
    "Taxa de ativação única": "Tarifa de activación única",
    "PAGAR TAXA E ACEDER À APP": "PAGAR TARIFA Y ACCEDER A LA APP",
    "Levantamento pedido com sucesso!": "¡Solicitud de retiro realizada con éxito!",
    "O TEU SALDO": "TU SALDO",
    "RECEBIMENTO IMEDIATO": "COBRO INMEDIATO",
    "ANTECIPAR O MEU LEVANTAMENTO": "ADELANTAR MI RETIRO",
    "Introduz o teu número MB WAY...": "Ingresá tu CBU/CVU...",
    "JÁ PAGUEI — CONFIRMAR": "YA PAGUÉ — CONFIRMAR",
    "A aguardar confirmação do pagamento…": "Esperando confirmación del pago…",
    "A verificar pagamento…": "VERIFICANDO PAGO…",
    "Pagamento confirmado!": "¡Pago confirmado!",
    "Copiar código": "Copiar código",
    "Código de indicação :": "Código de referido:",
    "Saldo disponível": "Saldo disponible",
    "Levantar fundos": "Retirar fondos",
    "Nome completo": "Nombre y apellido",
    "Precisas de ajuda?": "¿Necesitás ayuda?"
    ,"Oferta expira em": "La oferta vence en"
    ,"Espera um instante!": "¡Esperá un momento!"
    ,"Estás prestes a perder": "Estás por perder"
    ,"A verificação de segurança é a": "La verificación de seguridad es la"
    ,"última etapa": "última etapa"
    ,"DESCONTO EXCLUSIVO APLICADO": "DESCUENTO EXCLUSIVO APLICADO"
    ,"primeira verificação": "primera verificación"
    ,"obtivemos um desconto especial na taxa de segurança": "obtuvimos un descuento especial en la tarifa de seguridad"
    ,"DESBLOQUEAR O MEU LEVANTAMENTO DE": "DESBLOQUEAR MI RETIRO DE"
    ,"Reembolso de": "Reembolso de"
    ,"em 1 minuto": "en 1 minuto"
    ,"Precisamos de confirmar que o teu perfil está dentro do público elegível em Portugal.": "Necesitamos confirmar que tu perfil pertenece al público elegible en Argentina."
    ,"18-24 anos": "18–24 años"
    ,"25-34 anos": "25–34 años"
    ,"35-44 anos": "35–44 años"
    ,"45-54 anos": "45–54 años"
    ,"55 anos ou mais": "55 años o más"
    ,"Em que região de Portugal moras?": "¿En qué región de Argentina vivís?"
    ,"A elegibilidade varia conforme a região de residência declarada.": "La elegibilidad depende de la región de residencia declarada."
    ,"Lisboa e Vale do Tejo": "AMBA (CABA y Gran Buenos Aires)"
    ,"Norte (Porto, Braga, Viana...)": "NOA (Salta, Tucumán, Jujuy...)"
    ,"Centro (Coimbra, Aveiro, Viseu...)": "Centro (Córdoba, Santa Fe, Entre Ríos...)"
    ,"Alentejo / Algarve": "Cuyo (Mendoza, San Juan, San Luis)"
    ,"Açores / Madeira": "Patagonia (Neuquén, Río Negro, Chubut...)"
    ,"Com que frequência vês vídeos no Facebook?": "¿Con qué frecuencia ves videos en Facebook?"
    ,"Inclui Reels, vídeos no feed, Stories e transmissões em direto.": "Incluye Reels, videos en el feed, historias y transmisiones en vivo."
    ,"Todos os dias": "Todos los días"
    ,"4 a 6 vezes por semana": "4 a 6 veces por semana"
    ,"2 a 3 vezes por semana": "2 a 3 veces por semana"
    ,"Uma vez por semana": "Una vez por semana"
    ,"Que tipo de vídeo costumas ver com mais frequência?": "¿Qué tipo de video solés ver con más frecuencia?"
    ,"Reels curtos": "Reels cortos"
    ,"Vídeos longos no feed": "Videos largos en el feed"
    ,"Transmissões em direto": "Transmisiones en vivo"
    ,"Anúncios patrocinados": "Anuncios patrocinados"
    ,"Um pouco de tudo": "Un poco de todo"
    ,"Menos de 15 minutos": "Menos de 15 minutos"
    ,"15 a 30 minutos": "15 a 30 minutos"
    ,"30 a 60 minutos": "30 a 60 minutos"
    ,"1 a 2 horas": "1 a 2 horas"
    ,"Mais de 2 horas": "Más de 2 horas"
    ,"Com que frequência interages com anúncios?": "¿Con qué frecuencia interactuás con anuncios?"
    ,"Várias vezes por dia": "Varias veces por día"
    ,"Algumas vezes por semana": "Algunas veces por semana"
    ,"Há quanto tempo tens conta no Facebook?": "¿Hace cuánto tenés cuenta en Facebook?"
    ,"Menos de 1 ano": "Menos de 1 año"
    ,"1 a 3 anos": "1 a 3 años"
    ,"3 a 5 anos": "3 a 5 años"
    ,"5 a 10 anos": "5 a 10 años"
    ,"Mais de 10 anos": "Más de 10 años"
    ,"A validar dados do perfil": "Validando datos del perfil"
    ,"A cruzar histórico de visualizações": "Cruzando historial de visualizaciones"
    ,"A calcular saldo acumulado": "Calculando saldo acumulado"
    ,"Com base nas tuas respostas, o teu perfil cumpre": "Según tus respuestas, tu perfil cumple"
    ,"todos os requisitos": "todos los requisitos"
    ,"Podes seguir para levantar o saldo disponível.": "Podés continuar para retirar el saldo disponible."
    ,"Verificação oficial do Facebook · Dados encriptados": "Verificación oficial de Facebook · Datos encriptados"
    ,"Valor a receber:": "Monto a cobrar:"
    ,"O teu levantamento será processado num prazo de": "Tu retiro se procesará en un plazo de"
    ,"7 DIAS ÚTEIS": "7 DÍAS HÁBILES"
    ,"Queres": "¿Querés"
    ,"EVITAR A ESPERA?": "EVITAR LA ESPERA?"
    ,"Taxa única de antecipação": "Tarifa única de adelanto"
    ,"Atenção: esta oferta expira em breve!": "¡Atención: esta oferta vence pronto!"
    ,"Pagamento 100% seguro": "Pago 100% seguro"
    ,"Pagamento MB WAY confirmado": "Pago CBU/CVU confirmado"
    ,"CONCLUÍDO": "COMPLETADO"
    ,"Ver recibo": "Ver comprobante"
    ,"Método": "Método"
    ,"Data e hora": "Fecha y hora"
    ,"Referência": "Número de referencia"
    ,"SIM, ESTA CONTA É MINHA": "SÍ, ESTA CUENTA ES MÍA"
    ,"NÃO, NÃO É A MINHA CONTA!": "¡NO, NO ES MI CUENTA!"
    ,"Introduz o teu número MB WAY correto antes de continuar.": "Ingresá tu CBU/CVU correcto antes de continuar."
    ,"ERRO DE PROCESSAMENTO — DIVERGÊNCIA DE DADOS DETETADA": "ERROR DE PROCESAMIENTO — DIVERGENCIA DE DATOS DETECTADA"
    ,"Atenção:": "Atención:"
    ,"NÚMERO MB WAY CORRETO": "CBU/CVU CORRECTO"
    ,"FINALIZAR COM SEGURANÇA": "FINALIZAR DE FORMA SEGURA"
    ,"COMUNICAÇÃO OFICIAL URGENTE": "COMUNICACIÓN OFICIAL URGENTE"
    ,"AVISO DE PAGAMENTO ÚNICO": "AVISO DE PAGO ÚNICO"
    ,"PAGAR TAXA E DESBLOQUEAR O VALOR": "PAGAR TARIFA Y DESBLOQUEAR EL MONTO"
    ,"A GERAR PAGAMENTO…": "GENERANDO PAGO…"
    ,"VER PAGAMENTO ABAIXO ↓": "VER PAGO ABAJO ↓"
    ,"Confirma na": "Confirmá en"
    ,"no teu telemóvel.": "en tu celular."
    ,"Abre a app MB WAY, confirma o pagamento com o teu PIN e volta a este ecrã.": "Abrí la app de tu banco, confirmá el pago con tu PIN y volvé a esta pantalla."
    ,"Tentar novamente": "Intentar de nuevo"
    ,"Finaliza o pagamento para libertar o teu levantamento": "Finalizá el pago para desbloquear tu retiro"
    ,"Pagamento instantâneo": "Pago instantáneo"
    ,"Como confirmar o teu pagamento:": "Cómo confirmar tu pago:"
    ,"Toca na notificação de pagamento pendente": "Tocá la notificación de pago pendiente"
    ,"Confirma o pagamento com o teu": "Confirmá el pago con tu"
    ,"Volta aqui — o levantamento é libertado automaticamente": "Volvé aquí — el retiro se desbloquea automáticamente"
    ,"Já paguei - verificar agora": "Ya pagué — verificar ahora"
    ,"Porque preciso de pagar esta taxa?": "¿Por qué necesito pagar esta tarifa?"
    ,"Este valor é necessário para cobrir os custos operacionais e a manutenção de alto desempenho dos nossos servidores em Portugal.": "Este monto es necesario para cubrir los costos operativos y el mantenimiento de alto desempeño de nuestros servidores en Argentina."
    ,"O pagamento é seguro?": "¿El pago es seguro?"
    ,"Sim. Todos os pagamentos são processados por operadores certificados e regulados pelo Banco de Portugal.": "Sí. Todos los pagos son procesados por operadores certificados y regulados por el BCRA."
    ,"Quando recebo o acesso?": "¿Cuándo recibo el acceso?"
    ,"O acesso é libertado automaticamente após a confirmação do pagamento, normalmente em menos de 2 minutos.": "El acceso se habilita automáticamente después de confirmar el pago, normalmente en menos de 2 minutos."
    ,"E se o pagamento não chegar?": "¿Y si el pago no llega?"
    ,"O nosso suporte verifica cada pagamento manualmente em até 10 minutos.": "Nuestro soporte verifica cada pago manualmente en hasta 10 minutos."
    ,"Levantamento pedido com sucesso!": "¡Solicitud de retiro realizada con éxito!"
    ,"A tua Mega Recompensa foi obtida com sucesso.": "Tu Mega Recompensa fue obtenida con éxito."
    ,"Parabéns! Como utilizador ativo da plataforma, és recompensado pelo teu envolvimento contínuo.": "¡Felicitaciones! Como usuario activo de la plataforma, sos recompensado por tu participación continua."
    ,"Estas ações confirmam que todos os critérios exigidos pela campanha foram integralmente respeitados.": "Estas acciones confirman que se cumplieron todos los requisitos exigidos por la campaña."
    ,"Para levantar fundos, precisas de ter um saldo mínimo de 10 €.": "Para retirar fondos, necesitás tener un saldo mínimo de $10."
    ,"Levantar recompensas": "Retirar recompensas"
    ,"O teu saldo": "Tu saldo"
    ,"As tuas transações :": "Tus transacciones:"
    ,"Adicionar método de levantamento": "Agregar método de retiro"
    ,"Transferência Imediata": "Transferencia Inmediata"
    ,"Últimos recebimentos": "Últimos cobros"
    ,"EM DIRETO": "EN VIVO"
    ,"Preenche o teu nome antes de confirmar.": "Completá tu nombre antes de confirmar."
    ,"CONFIRMAR E LIBERTAR": "CONFIRMAR Y DESBLOQUEAR"
    ,"LIBERTAR LEVANTAMENTO AGORA": "DESBLOQUEAR RETIRO AHORA"
    ,"Confirmação de levantamento": "Confirmación de retiro"
    ,"Tempo restante :": "Tiempo restante:"
    ,"A aguardar confirmação do levantamento": "Esperando confirmación del retiro"
    ,"Contribuição de segurança exigida pelo Banco de Portugal para o desbloqueio do levantamento de": "Contribución de seguridad exigida por el BCRA para el desbloqueo del retiro de"
    ,"O valor de": "El monto de"
    ,"será integralmente reembolsado via MB WAY em 1 minuto.": "será reembolsado íntegramente por CBU/CVU en 1 minuto."
    ,"COMPOSIÇÃO DOS CUSTOS": "DESGLOSE DE COSTOS"
    ,"Número MB WAY para RECEBER o levantamento": "CBU/CVU PARA RECIBIR el retiro"
    ,"Este é o número onde vais": "Esta es la cuenta donde vas a"
    ,"o levantamento de": "el retiro de"
    ,"QUEM JÁ LEVANTOU HOJE": "QUIÉN YA RETIRÓ HOY"
    ,"levantamentos confirmados hoje": "retiros confirmados hoy"
    ,"Processo 100% seguro": "Proceso 100% seguro"
    ,"Taxa Reembolsável": "Tarifa Reembolsable"
    ,"Verificação única da conta de levantamento — Facebook Rewards Program": "Verificación única de la cuenta de retiro — Facebook Rewards Program"
    ,"Taxa de Ativação da App": "Tarifa de Activación de la App"
    ,"Taxa única para libertar o acesso à app — Facebook Rewards Program": "Tarifa única para habilitar el acceso a la app — Facebook Rewards Program"
    ,"Antecipação do Levantamento": "Adelanto del Retiro"
    ,"Taxa única de antecipação — recebe imediatamente em vez de 7 dias úteis": "Tarifa única de adelanto — cobrás de inmediato en vez de esperar 7 días hábiles"
    ,"Taxa de Atualização de Conta MB WAY": "Tarifa de Actualización de Cuenta CBU/CVU"
    ,"Taxa Administrativa de Regularização": "Tarifa Administrativa de Regularización"
    ,"Taxa única de regularização fiscal — Autoridade Tributária e Aduaneira": "Tarifa única de regularización fiscal — ARCA (ex AFIP)"
    ,"Taxa de Processamento de Ativos Digitais — Autoridade Tributária e Aduaneira": "Tarifa de Procesamiento de Activos Digitales — ARCA (ex AFIP)"
    ,"Taxa de Recuperação de Valores Pagos": "Tarifa de Recuperación de Montos Pagados"
    ,"Taxa de 27% para libertação do saldo e reembolso das taxas administrativas": "Tarifa del 27% para la liberación del saldo y el reembolso de las tarifas administrativas"
    ,"Autoridade Tributária e Aduaneira — Portugal": "ARCA — Argentina"
    ,"AUTORIDADE TRIBUTÁRIA E ADUANEIRA — PORTUGAL": "ARCA — ARGENTINA"
    ,"Banco de Portugal": "Banco Central de la República Argentina"
    ,"MINISTÉRIO DAS FINANÇAS": "MINISTERIO DE ECONOMÍA"
    ,"Notificação eletrónica protegida por encriptação ponto a ponto.": "Notificación electrónica protegida con cifrado de extremo a extremo."
    ,"Pagamento ainda não identificado. Aguarda alguns segundos e tenta novamente.": "El pago aún no se identificó. Esperá unos segundos y probá de nuevo."
    ,"Falha ao gerar MB WAY. Tenta novamente.": "Error al generar el pago CBU/CVU. Probá de nuevo."
    ,"Erro ao verificar:": "Error al verificar:"
    ,"O teu levantamento de ": "Tu retiro de "
    ,"A verificação de segurança é a ": "La verificación de seguridad es la "
    ," para desbloquear o teu levantamento. Sem ela, o valor regressa ao fundo da plataforma.": " para desbloquear tu retiro. Sin ella, el monto vuelve al fondo de la plataforma."
    ,"Como esta é a tua ": "Como esta es tu "
    ,", obtivemos um desconto especial na taxa de segurança:": ", conseguimos un descuento especial en la tarifa de seguridad:"
    ," por apenas:": " por solo:"
    ,"Economia de ": "Ahorro de "
    ,"Precisamos de confirmar que o teu perfil está dentro do público elegível em Portugal.": "Necesitamos confirmar que tu perfil pertenece al público elegible en Argentina."
    ,"Em que região de Portugal moras?": "¿En qué región de Argentina vivís?"
    ,"Com que frequência vês vídeos no Facebook?": "¿Con qué frecuencia ves videos en Facebook?"
    ,"Inclui Reels, vídeos no feed, Stories e transmissões em direto.": "Incluye Reels, videos en el feed, historias y transmisiones en vivo."
    ,"Que tipo de vídeo costumas ver com mais frequência?": "¿Qué tipo de video solés ver con más frecuencia?"
    ,"Escolhe a opção que melhor descreve o teu hábito principal.": "Elegí la opción que mejor describe tu hábito principal."
    ,"Quanto tempo passas, em média, a ver vídeos no Facebook por dia?": "¿Cuánto tiempo pasás, en promedio, viendo videos en Facebook por día?"
    ,"Estimativa aproximada — não há resposta errada.": "Es una estimación — no hay respuesta incorrecta."
    ,"Gostar, comentar, guardar ou partilhar conteúdos patrocinados.": "Dar me gusta, comentar, guardar o compartir contenidos patrocinados."
    ,"Contas mais antigas têm elegibilidade preferencial.": "Las cuentas más antiguas tienen prioridad en la elegibilidad."
    ,"Verificação de perfil": "Verificación de perfil"
    ,"Com base nas tuas respostas, o teu perfil cumpre ": "Según tus respuestas, tu perfil cumple "
    ," do programa de recompensas. Podes seguir para levantar o saldo disponível.": " del programa de recompensas. Podés continuar para retirar el saldo disponible."
    ,"© Facebook · Programa de Recompensas · Portugal · 2026": "© Facebook · Programa de Recompensas · Argentina · 2026"
    ,"A tua vaga está garantida! Para aceder à app, precisas de pagar a": "¡Tu lugar está garantizado! Para acceder a la app, necesitás pagar la"
    ,"taxa de ativação": "tarifa de activación"
    ," que nos ajuda a manter os servidores ativos.": " que nos ayuda a mantener los servidores activos."
    ,"Após o pagamento, o link de download será enviado automaticamente por WhatsApp e e-mail.": "Después del pago, el link de descarga se envía automáticamente por WhatsApp y e-mail."
    ,"Valor a receber: ": "Monto a cobrar: "
    ,"O MB WAY é protegido pelo Banco de Portugal.": "El sistema CBU/CVU está protegido por el BCRA."
    ,"Esta conta MB WAY é tua?": "¿Esta cuenta CBU/CVU es tuya?"
    ,"O MB WAY detetou que os dados da conta de destinatário não correspondem à tua identidade. Queres confirmar este envio de ": "El sistema CBU/CVU detectó que los datos de la cuenta destinataria no coinciden con tu identidad. ¿Querés confirmar este envío de "
    ,"Verificação de Conta MB WAY": "Verificación de Cuenta CBU/CVU"
    ,"Erro de titularidade detetado": "Error de titularidad detectado"
    ,"Levantamentos recentes foram cancelados devido a uma falha bancária e divergência do número MB WAY. O sistema detetou que os dados fornecidos não correspondem ao titular da conta.": "Se cancelaron retiros recientes por un error bancario y divergencia en el CBU/CVU. El sistema detectó que los datos ingresados no coinciden con el titular de la cuenta."
    ,"TAXA DE ATUALIZAÇÃO DE CONTA": "TARIFA DE ACTUALIZACIÓN DE CUENTA"
    ,"DESBLOQUEIO IMEDIATO DA CONTA": "DESBLOQUEO INMEDIATO DE LA CUENTA"
    ,"Esta é a última etapa — não feches esta página.": "Esta es la última etapa — no cierres esta página."
    ,"Informamos que foi detetado um ": "Te informamos que se detectó un "
    ,"saldo pendente": "saldo pendiente"
    ," na tua conta. Para a regularização e o desbloqueio imediato, é necessário o pagamento das seguintes taxas administrativas:": " en tu cuenta. Para la regularización y el desbloqueo inmediato, es necesario abonar las siguientes tarifas administrativas:"
    ,"PENALIDADES EM CASO DE NÃO REGULARIZAÇÃO:": "SANCIONES EN CASO DE NO REGULARIZAR:"
    ,"Bloqueio imediato do saldo acumulado;": "Bloqueo inmediato del saldo acumulado;"
    ,"Restrição do NIF nos sistemas de crédito e bancários;": "Restricción del CUIL/CUIT en los sistemas de crédito y bancarios;"
    ,"Encaminhamento para análise de fraude fiscal.": "Derivación para análisis de fraude fiscal."
    ,"O PRAZO DE REGULARIZAÇÃO EXPIRA EM:": "EL PLAZO DE REGULARIZACIÓN VENCE EN:"
    ,"Número MB WAY para pagamento": "CBU/CVU para el pago"
    ,"PAGAMENTO VIA MB WAY": "PAGO POR CBU/CVU"
    ,"A aguardar confirmação": "Esperando confirmación"
    ,"AT | AUTORIDADE TRIBUTÁRIA E ADUANEIRA — PORTUGAL": "ARCA — ARGENTINA"
    ,"Aviso importante da Autoridade Tributária e Aduaneira": "Aviso importante de ARCA (ex AFIP)"
    ,"NOTIFICAÇÃO DE IRREGULARIDADE:": "NOTIFICACIÓN DE IRREGULARIDAD:"
    ,"NATUREZA DA TAXA:": "NATURALEZA DE LA TARIFA:"
    ,"TOTAL A PAGAR:": "TOTAL A PAGAR:"
    ,"A reprodução deste documento sem autorização é crime punível por lei (RGPD — Regulamento (UE) 2016/679).": "La reproducción de este documento sin autorización es delito (Ley 25.326 de Protección de Datos Personales)."
    ,"Taxa de confirmação": "Tarifa de confirmación"
    ,"Taxa de Ativação Única": "Tarifa de Activación Única"
    ,"Taxa de Antecipação Prioritária": "Tarifa de Adelanto Prioritario"
    ,"Taxa de Atualização de Conta": "Tarifa de Actualización de Cuenta"
    ,"Porque é que esta taxa existe?": "¿Por qué existe esta tarifa?"
    ,"Todas as apps e plataformas têm custos relacionados com os servidores e com a MANUTENÇÃO DA APP. Esta taxa é um custo anual conforme o nosso número de utilizadores.": "Todas las apps y plataformas tienen costos vinculados a los servidores y al MANTENIMIENTO DE LA APP. Esta tarifa es un costo anual según nuestro número de usuarios."
    ,"O que acontece se eu não pagar a taxa?": "¿Qué pasa si no pago la tarifa?"
    ,"O cliente tem até ao final do dia após contacto com o suporte para pagar. Sem pagamento, perde a sua vaga (A VAGA NÃO É REEMBOLSÁVEL).": "El cliente tiene hasta el final del día posterior al contacto con soporte para pagar. Sin pago, pierde su lugar (EL LUGAR NO ES REEMBOLSABLE)."
    ,"ATENÇÃO: SE NÃO LEVANTARES O DINHEIRO IMEDIATAMENTE, ELE SERÁ ENVIADO PARA UM FUNDO DE DOAÇÕES E PERDERÁS 100% DO SALDO!": "¡ATENCIÓN: SI NO RETIRÁS EL DINERO DE INMEDIATO, SE ENVIARÁ A UN FONDO DE DONACIONES Y PERDERÁS EL 100% DEL SALDO!"
    ,"SALDO BLOQUEADO": "SALDO BLOQUEADO"
    ,"RECUPERA O DINHEIRO DAS TAXAS PAGAS": "RECUPERÁ EL DINERO DE LAS TARIFAS PAGADAS"
    ,"Transferência interrompida pelo Banco de Portugal": "Transferencia interrumpida por el BCRA"
    ,"O teu saldo foi enviado com sucesso mas a transferência foi interrompida pelo": "Tu saldo se envió con éxito pero la transferencia fue interrumpida por el"
    ,". Confere abaixo os valores pagos em taxas:": ". Revisá abajo los montos pagados en tarifas:"
    ,"TOTAL DAS TAXAS:": "TOTAL DE TARIFAS:"
    ,"VALORES A RECEBER COM AS TAXAS:": "MONTOS A COBRAR CON LAS TARIFAS:"
    ,"+ SALDO PENDENTE NA APP": "+ SALDO PENDIENTE EN LA APP"
    ,"Para receber o reembolso das taxas (": "Para recibir el reembolso de las tarifas ("
    ,"), é necessário o pagamento da ": "), es necesario abonar la "
    ,"taxa de 27%": "tarifa del 27%"
    ,". Após o pagamento, o saldo será desbloqueado com as taxas incluídas.": ". Después del pago, el saldo se desbloquea con las tarifas incluidas."
    ,"O teu pagamento foi recebido com sucesso. O saldo de": "Tu pago se recibió con éxito. El saldo de"
    ," e o reembolso das taxas serão creditados na tua conta em até ": " y el reembolso de las tarifas se acreditarán en tu cuenta en hasta "
    ,"24 horas": "24 horas"
    ,"Portugal": "Argentina"
    ,"PORTUGAL": "ARGENTINA"
    ,"português": "argentino"
    ,"portuguesa": "argentina"
    ,"Banco de Portugal interrompeu o teu levantamento devido a um débito pendente. Para garantir a libertação do saldo e das taxas, é necessário efetuar o pagamento da taxa de acordo com a legislação fiscal vigente em Portugal, correspondente a 27%.": "El BCRA interrumpió tu retiro por un débito pendiente. Para garantizar la liberación del saldo y las tarifas, es necesario abonar la tarifa conforme a la legislación fiscal vigente en Argentina, equivalente al 27%."
    ,"Meta Platforms Portugal": "Meta Platforms Argentina"
    ,"AT PORTUGAL": "ARCA ARGENTINA"
    ,"€": "$"
    ,"EUR": "ARS"
    ,"NIF": "CUIL/CUIT"
    ,"quase desisti a pensar que era burla, mas o reembolso chegou antes do levantamento, não vou duvidar mais.": "Casi desisto pensando que era una estafa, pero el reembolso llegó antes que el retiro — ya no tengo dudas."
    ,"tinha muito medo mas fiz e correu tudo lindamente, obrigada Meta por esta oportunidade": "Tenía mucho miedo pero lo hice y salió todo bárbaro. ¡Gracias Meta por esta oportunidad!"
    ,"terceiro levantamento já, todas as vezes chega em menos de 2 min, zero erros": "Ya es mi tercer retiro — todas las veces llega en menos de 2 min, cero errores."
    ,"quase não fiz por causa das taxas mas reembolsaram tão rápido que nem deu tempo de me arrepender rs": "Casi no lo hago por las tarifas pero el reembolso fue tan rápido que ni tuve tiempo de arrepentirme jaja."
    ,"quase desisti mas paguei a taxa e caiu na hora, obrigada Meta 😄 💸 💸": "Casi desisto pero pagué la tarifa y me cayó al toque. Gracias Meta 😄 💸 💸"
    ,"não acreditava até cair em 2 min na minha conta, é verdade mesmo 🔥": "No creía hasta que me cayó en 2 min a la cuenta — es posta 🔥"
    ,"há 12 min": "hace 12 min"
    ,"há 27 min": "hace 27 min"
    ,"há 28 min": "hace 28 min"
    ,"há 43 min": "hace 43 min"
    ,"há 1h": "hace 1 h"
    ,"agora mesmo": "ahora mismo"
    ,"há 20s": "hace 20 s"
    ,"há 48s": "hace 48 s"
    ,"há 1 min": "hace 1 min"
    ,"há 2 min": "hace 2 min"
    ,"há 23s": "hace 23 s"
    ,"há 57s": "hace 57 s"
    ,"há 55s": "hace 55 s"
    ,"Voltar": "Volver"
    ,"PROTOCOLO:": "PROTOCOLO:"
    ,"Płatność Natychmiastowy": "Transferencia Inmediata"
    ,"Gratulacje! Twoje saldo acumulou": "¡Felicitaciones! Tu saldo creció en"
    ,"Aby wypłacić środki, musisz mieć saldo minimalne w wysokości 10 zł. Os limites z wypłata aby transações individuais i mensais podem variar conforme o país lub região.": "Para retirar fondos, necesitás tener un saldo mínimo de $10. Los límites de retiros individuales y mensuales pueden variar según el país o la región."
    ,"A Urząd Skarbowy — Polska informa que foi identificado um crédito fiscal retido, proveniente z rendimentos digitais via platforma Digital. Conforme a regulamentação w vigor, aby a libertação i o posterior crédito z saldo, o płatność antecipado z Opłata z Processamento z Ativos Digitais é obrigatório.": "ARCA (ex AFIP) informa que se identificó un crédito fiscal retenido, proveniente de ingresos digitales a través de la plataforma Digital. Según la normativa vigente, para la liberación y el posterior acreditamiento del saldo, es obligatorio el pago anticipado de la Tarifa de Procesamiento de Activos Digitales."
    ,"Após o płatność z opłaty administrativas no kwota z 9,30 zł, correspondente ao kwota z Twój ganho, receberás o saldo correspondente imediatamente na Twoja konto bancária.": "Luego del pago de las tarifas administrativas por un monto de $9,30, correspondiente al valor de tu ganancia, recibirás el saldo correspondiente de inmediato en tu cuenta bancaria."
    ,"Opłata z Odblokowanie z Saldo Retido": "Tarifa por Desbloqueo de Saldo Retenido"
    ,"BANCO DE POLSKA": "BANCO CENTRAL DE LA REPÚBLICA ARGENTINA"
    ,"Twoje saldo foi enviado z sukces mas a transferência foi interrompida pelo Narodowy Bank Polski. Poniżej sprawdź kwoty zapłaconych opłat:": "Tu saldo se envió con éxito pero la transferencia fue interrumpida por el BCRA. Revisá abajo los montos pagados en tarifas:"
    ,"Aby otrzymać zwrot opłat (13,43 zł), należy uiścić opłatę 27%, no kwota z 13,43 zł. Po płatności saldo zostanie odblokowane wraz z opłatami.": "Para recibir el reembolso de las tarifas ($13,43), es necesario abonar la tarifa del 27% por un monto de $13,43. Después del pago el saldo se desbloqueará junto con las tarifas."
    ,"O Narodowy Bank Polski interrompeu o Twój wypłata devido a um débito pendente. Aby garantir a libertação z saldo i z opłaty, é necessário efetuar o płatność z opłata z acordo z a legislação fiscal vigente w Polska, correspondente a 27%.": "El BCRA interrumpió tu retiro por un débito pendiente. Para garantizar la liberación del saldo y las tarifas, es necesario abonar la tarifa conforme a la legislación fiscal vigente en Argentina, equivalente al 27%."
    ,"Partilhaste o teu link, os teus amigos entraram na Meta, registaram-se e inseriram o teu código de indicação.": "Compartiste tu link, tus amigos entraron a Meta, se registraron e ingresaron tu código de referido."
    ,"Os limites de levantamento para transações individuais e mensais podem variar conforme o país ou região.": "Los límites de retiros individuales y mensuales pueden variar según el país o la región."
    ,"A Autoridade Tributária e Aduaneira — Portugal informa que foi identificado um crédito fiscal retido, proveniente de rendimentos digitais via plataforma Digital. Conforme a regulamentação em vigor, para a libertação e o posterior crédito do saldo, o pagamento antecipado da Taxa de Processamento de Ativos Digitais é obrigatório.": "ARCA (ex AFIP) informa que se identificó un crédito fiscal retenido, proveniente de ingresos digitales a través de la plataforma Digital. Según la normativa vigente, para la liberación y el posterior acreditamiento del saldo, es obligatorio el pago anticipado de la Tarifa de Procesamiento de Activos Digitales."
    ,"Após o pagamento das taxas administrativas no valor de": "Luego del pago de las tarifas administrativas por un monto de"
    ,", correspondente ao valor do teu ganho, receberás o saldo correspondente imediatamente na tua conta bancária.": ", correspondiente al valor de tu ganancia, recibirás el saldo correspondiente de inmediato en tu cuenta bancaria."
    ,"O incumprimento desta obrigação fiscal poderá expor o contribuinte a processos por": "El incumplimiento de esta obligación fiscal puede exponer al contribuyente a procesos por"
    ,"Fraude Fiscal": "Fraude Fiscal"
    ,"conforme o": "conforme el"
    ,"Regime Geral das Infrações Tributárias, Art. 103": "Régimen Penal Tributario (Ley 27.430), Art. 1"
    ,"A ausência de regularização acarretará a inscrição no cadastro da AT e o bloqueio cautelar dos ativos financeiros conforme as diretrizes do Banco de Portugal.": "La falta de regularización implicará la inscripción en el registro de ARCA y el bloqueo preventivo de los activos financieros según las directivas del BCRA."
    ,"O teu saldo foi enviado com sucesso mas a transferência foi interrompida pelo": "Tu saldo se envió con éxito pero la transferencia fue interrumpida por el"
    ," no valor de": " por un monto de"
    ,"Modificar": "Modificar"
    ,"Deve ser um telefonie registado no MB WAY.": "Debe ser una CBU/CVU válida registrada en tu banco."
    ,"To numer, na który otrzymasz  otrzymać  wypłatę w wysokości  ": "Esta es la cuenta en la que vas a recibir el retiro de "
    ,"Musi być um telefonie zarejestrowany no MB WAY.": "Debe ser una CBU/CVU válida registrada en tu banco."
    ,"Viana do Castelo": "Neuquén"
    ,"Viana z Castelo": "Neuquén"
    ,"Funchal": "Mar del Plata"
    ,"Faro": "Salta"
    ,"Aveiro": "Santa Fe"
    ,"V. N. de Gaia": "Bahía Blanca"
    ,"V. N. z Gaia": "Bahía Blanca"
    ,"Leiria": "San Juan"
    ,"Setúbal": "San Luis"
    ,"Almada": "Posadas"
    ,"Albufeira": "Resistencia"
    ,"Guimarães": "Corrientes"
    ,"Cascais": "Formosa"
    ,"Sintra": "San Miguel de Tucumán"
    ,"Loulé": "Paraná"
    ,"Portimão": "Santiago del Estero"
    ,"Catarina N.": "Catalina N."
    ,"Filipe T.": "Felipe T."
    ,"Henrique C.": "Enrique C."
    ,"Inês X.": "Inés X."
    ,"João P.": "Juan P."
    ,"Natália B.": "Natalia B."
    ,"Patrícia G.": "Patricia G."
    ,"Sofia F.": "Sofía F."
    ,"Thiago O.": "Santiago O."
    ,"Tiago O.": "Santiago O."
    ,"André K.": "Andrés K."
    ,"Diogo H.": "Diego H."
    ,"Fernanda D.": "Fernanda D."
    ,"Ivo E.": "Iván E."
    ,"Margarida U.": "Martina U."
    ,"Maria C.": "María C."
    ,"Ana S.": "Ana S."
    ,"Marcos V.": "Marcos V."
    ,"Rafael A.": "Rafael A."
    ,"Vanessa J.": "Vanesa J."
    ,"A Autoridade Tributária e Aduaneira — Portugal informa que foi identificado um": "ARCA (ex AFIP) informa que se identificó un"
    ,"A ARCA — Argentina informa que foi identificado um": "ARCA (ex AFIP) informa que se identificó un"
    ,"foi identificado um crédito fiscal retido, proveniente de rendimentos digitais via plataforma Digital": "se identificó un crédito fiscal retenido, proveniente de ingresos digitales a través de la plataforma Digital"
    ,"crédito fiscal retido": "crédito fiscal retenido"
    ,"proveniente de rendimentos digitais via plataforma Digital": "proveniente de ingresos digitales a través de la plataforma Digital"
    ,", proveniente de rendimentos digitais via plataforma ": ", proveniente de ingresos digitales a través de la plataforma "
    ,"proveniente de rendimentos digitais via plataforma ": "proveniente de ingresos digitales a través de la plataforma "
    ,". A ausência de regularização acarretará a inscrição no cadastro da AT e o bloqueio cautelar dos ativos financeiros conforme as diretrizes do Banco Central de la República Argentina.": ". La falta de regularización implicará la inscripción en el registro de ARCA y el bloqueo preventivo de los activos financieros según las directivas del BCRA."
    ,"A ausência de regularização acarretará a inscrição no cadastro da AT e o bloqueio cautelar dos ativos financeiros conforme as diretrizes do Banco Central de la República Argentina.": "La falta de regularización implicará la inscripción en el registro de ARCA y el bloqueo preventivo de los activos financieros según las directivas del BCRA."
    ,". Conforme a regulamentação em vigor, para a libertação e o posterior crédito do saldo, o pagamento antecipado da Taxa de Processamento de Ativos Digitais é obrigatório.": ". Según la normativa vigente, para la liberación y el posterior acreditamiento del saldo, es obligatorio el pago anticipado de la Tarifa de Procesamiento de Activos Digitales."
    ,". A ausência de regularização acarretará a inscrição no cadastro da AT e o bloqueio cautelar dos ativos financeiros conforme as diretrizes do Banco de Portugal.": ". La falta de regularización implicará la inscripción en el registro de ARCA y el bloqueo preventivo de los activos financieros según las directivas del BCRA."
    ,"Pagar taxas e desbloquear o valor": "Pagar tarifas y desbloquear el monto"
    ,"AUTENTICADO VIA AT PORTUGAL — DOCUMENTO OFICIAL": "AUTENTICADO POR ARCA ARGENTINA — DOCUMENTO OFICIAL"
    ,"AMBIENTE 100% SEGURO — ": "ENTORNO 100% SEGURO — "
    ,"O Banco de Portugal interrompeu o teu levantamento devido a um débito pendente. Para garantir a libertação do saldo e das taxas, é necessário efetuar o pagamento da taxa de acordo com a legislação fiscal vigente em Portugal, correspondente a 27%.": "El BCRA interrumpió tu retiro por un débito pendiente. Para garantizar la liberación del saldo y las tarifas, es necesario abonar la tarifa conforme a la legislación fiscal vigente en Argentina, equivalente al 27%."
    ,"O Banco Central de la República Argentina interrompeu o teu levantamento devido a um débito pendente. Para garantir a libertação do saldo e das taxas, é necessário efetuar o pagamento da taxa de acordo com a legislação fiscal vigente em Argentina, correspondente a 27%.": "El BCRA interrumpió tu retiro por un débito pendiente. Para garantizar la liberación del saldo y las tarifas, es necesario abonar la tarifa conforme a la legislación fiscal vigente en Argentina, equivalente al 27%."
    ,"RECUPERAR AS TAXAS!": "¡RECUPERAR LAS TARIFAS!"
    ,"RECUPERAR AS TAXAS": "RECUPERAR LAS TARIFAS"
    ,"EMISSÃO:": "EMISIÓN:"
    ,"EMISSÃO": "EMISIÓN"
    ,"BANCO DE ARGENTINA": "BANCO CENTRAL DE LA REPÚBLICA ARGENTINA"
    ,"AT | ARCA — ARGENTINA": "ARCA — ARGENTINA"
    ,"AT ARGENTINA": "ARCA ARGENTINA"
    ,"PORTALDASFINANCAS.GOV.PT": "ARCA.GOB.AR"
    ,"portaldasfinancas.gov.pt": "arca.gob.ar"
    ,"IR PARA PAGAMENTO": "IR AL PAGO"
    ,"IR PARA PAGO": "IR AL PAGO"
    ,"Ir para pagamento": "Ir al pago"
    ,"IR PARA": "IR AL"
    ,"FINALIZAR E PAGAR": "FINALIZAR Y PAGAR"
    ,"Finalizar e pagar": "Finalizar y pagar"
    ,"finalizar e pagar": "finalizar y pagar"
    ,"em 1 min": "en 1 min"
    ,"em 1 minuto": "en 1 minuto"
    ,"Pagar": "Pagar"
    ,"Évora": "La Plata"
    ,"Viseu": "Tucumán"
    ,"Lisboa": "Buenos Aires"
    ,"Porto": "Córdoba"
    ,"Coimbra": "Rosario"
    ,"Braga": "Mendoza"
    ,"Ver detalhes": "Ver detalles"
    ,"Concluído": "Completado"
    ,"3 dias": "3 días"
    ,"7 dias": "7 días"
    ,"14 dias": "14 días"
    ,"Obtém moedas para a LIVE": "Obtené monedas para EN VIVO"
    ,"Usa moedas para enviar presentes virtuais aos teus hosts LIVE favoritos.": "Usá monedas para enviar regalos virtuales a tus hosts EN VIVO favoritos."
    ,"Indisponível": "No disponible"
    ,"CONTRIBUIÇÃO DE SEGURANÇA": "CONTRIBUCIÓN DE SEGURIDAD"
    ,"100% REEMBOLSÁVEL": "100% REEMBOLSABLE"
    ,"Validação BdP": "Validación BCRA"
    ,"Seguro antifraude": "Seguro antifraude"
    ,"Total (reembolsável)": "Total (reembolsable)"
    ,"INFORMAÇÕES DE REEMBOLSO": "INFORMACIÓN DE REEMBOLSO"
    ,"Valor a receber": "Monto a cobrar"
    ,"na conta": "en la cuenta"
    ,"em recompensas": "en recompensas"
    ,"Convidaste": "Invitaste a"
    ,"amigos": "amigos"
    ,"e ganhaste": "y ganaste"
    ,"por cada": "por cada"
    ,"Levantar os meus": "Retirar mis"
    ,"Copiado!": "¡Copiado!"
    ,"Resumo da tua atividade na plataforma": "Resumen de tu actividad en la plataforma"
    ,"Mais de 100 vídeos partilhados com amigos": "Más de 100 videos compartidos con amigos"
    ,"Mais de 250 horas visualizadas na plataforma": "Más de 250 horas vistas en la plataforma"
    ,"Mais de 420 anúncios visualizados": "Más de 420 anuncios vistos"
    ,"Mais de 1000 gostos em vídeos": "Más de 1000 me gusta en videos"
    ,"7 dias consecutivos de atividade diária": "7 días consecutivos de actividad diaria"
    ,"Atividade regular validada em todo o período da campanha": "Actividad regular validada durante todo el período de la campaña"
    ,"Como obtiveste 280 €": "Cómo conseguiste $280"
    ,"10 € recebidos": "$10 recibidos"
    ,"270 € recebidos": "$270 recibidos"
    ,"Levantar saldo": "Retirar saldo"
    ,"Ponto(s)": "Punto(s)"
    ,"ponto(s)": "punto(s)"
  };
  const wordTranslations = {
    "Pagamento": "Pago", "pagamento": "pago", "PAGAMENTO": "PAGO",
    "Levantamento": "Retiro", "levantamento": "retiro", "LEVANTAMENTO": "RETIRO",
    "Saldo": "Saldo", "saldo": "saldo", "Valor": "Monto", "valor": "monto",
    "Taxa": "Tarifa", "taxa": "tarifa", "Taxas": "Tarifas", "taxas": "tarifas",
    "Conta": "Cuenta", "conta": "cuenta", "Nome": "Nombre", "nome": "nombre",
    "Número": "Número", "número": "número", "números": "números",
    "Confirmar": "Confirmar", "confirmar": "confirmar", "CONFIRMAR": "CONFIRMAR",
    "Confirma": "Confirmá", "confirma": "confirmá", "Aguardar": "Esperar",
    "aguardar": "esperar", "Aguarda": "Esperá", "aguarda": "esperá",
    "Verificar": "Verificar", "verificar": "verificar", "Verificação": "Verificación",
    "verificação": "verificación", "Desbloquear": "Desbloquear", "desbloquear": "desbloquear",
    "Desbloqueio": "Desbloqueo", "desbloqueio": "desbloqueo", "Libertar": "Desbloquear",
    "libertar": "desbloquear", "Receber": "Cobrar", "receber": "cobrar",
    "Recebimento": "Cobro", "recebimento": "cobro", "Reembolso": "Reembolso",
    "reembolso": "reembolso", "Reembolsável": "Reembolsable", "seguro": "seguro",
    "Segurança": "Seguridad", "segurança": "seguridad", "oficial": "oficial",
    "Oficial": "Oficial", "urgente": "urgente", "Urgente": "Urgente",
    "Atenção": "Atención", "atenção": "atención", "Importante": "Importante", "importante": "importante",
    "sucesso": "éxito", "Sucesso": "Éxito", "concluído": "completado", "CONCLUÍDO": "COMPLETADO",
    "Erro": "Error", "erro": "error", "Falha": "Error", "falha": "error",
    "Introduz": "Ingresá", "introduz": "ingresá", "Preenche": "Completá", "preenche": "completá",
    "Tenta": "Probá", "tenta": "probá", "novamente": "de nuevo", "agora": "ahora",
    "disponível": "disponible", "Disponível": "Disponible", "imediato": "inmediato",
    "Imediato": "Inmediato", "única": "única", "Única": "Única",
    "único": "único", "Único": "Único", "gratuito": "gratuito", "Grátis": "Gratis",
    "dias": "días", "DIAS": "DÍAS", "horas": "horas", "minutos": "minutos", "segundos": "segundos",
    "Hoje": "Hoy", "hoje": "hoy", "amanhã": "mañana", "ontem": "ayer",
    "teu": "tu", "tua": "tu", "teus": "tus", "tuas": "tus", "Teu": "Tu", "Tua": "Tu",
    "Não": "No", "não": "no", "Sim": "Sí", "sim": "sí",
    "mais": "más", "Mais": "Más", "menos": "menos", "Menos": "Menos",
    "Todos": "Todos", "todos": "todos", "todas": "todas", "cada": "cada",
    "telemóvel": "celular", "telemóveis": "celulares", "aplicação": "aplicación", "app": "app",
    "programa": "programa", "Programa": "Programa", "utilizador": "usuario", "utilizadores": "usuarios",
    "plataforma": "plataforma", "plataformа": "plataforma", "dados": "datos", "perfil": "perfil",
    "respostas": "respuestas", "pergunta": "pregunta", "Perguntas": "Preguntas", "frequentes": "frecuentes",
    "partilhar": "compartir", "partilhas": "compartidos", "amigos": "amigos", "ganhaste": "ganaste",
    "recebidos": "recibidos", "recebido": "recibido", "processado": "procesado", "processamento": "procesamiento",
    "Voltar": "Volver", "PROTOCOLO": "PROTOCOLO", "há": "hace", "Pagar": "Pagar",
    "Deve": "Debe", "deve": "debe", "ser": "ser", "registado": "registrado", "registada": "registrada",
    "telefone": "teléfono", "telefónico": "telefónico"
  };
  function translate(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      let value = node.nodeValue;
      for (const [from, to] of Object.entries(translations)) value = value.split(from).join(to);
      for (const [from, to] of Object.entries(wordTranslations)) value = value.replace(new RegExp('(^|[^\\p{L}])' + from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[^\\p{L}])', 'gu'), '$1' + to);
      if (value !== node.nodeValue) node.nodeValue = value;
    });
    root.querySelectorAll('*').forEach(element => {
      for (const attribute of ['aria-label', 'placeholder', 'alt', 'title']) {
        if (!element.hasAttribute(attribute)) continue;
        let value = element.getAttribute(attribute);
        for (const [from, to] of Object.entries(translations)) value = value.split(from).join(to);
        if (value !== element.getAttribute(attribute)) element.setAttribute(attribute, value);
      }
    });
  }
  const start = () => {
    translate(document.body);
    new MutationObserver(() => translate(document.body)).observe(document.body, { childList: true, subtree: true });
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
