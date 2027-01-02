export const REPLACES = 'science/computer-networks';

export const GLOSSARY = [
  {
    term: 'computer network',
    definition:
      'Two or more computers connected so they can share data and resources. The Internet is the largest network of networks.',
  },
  {
    term: 'local area network',
    definition:
      'A network that connects computers and devices in a limited geographic area such as a home, school, office building or a few buildings close together.',
  },
  {
    term: 'wide area network',
    definition:
      'A network that covers a broad geographic area such as a city, a country or an entire continent, using telephone lines, cables, fibre or radio waves.',
  },
  {
    term: 'packet',
    definition:
      'A small unit of data sent across a network. Each packet has a header with control information such as addresses, and a payload with the data.',
  },
  {
    term: 'routing',
    definition:
      'The process of selecting a path for packets to travel from source to destination. Routers forward each packet using its destination address.',
  },
  {
    term: 'protocol',
    definition:
      'A set of rules that determines how data is transmitted and received across a network. TCP, UDP, IP and HTTP are all protocols.',
  },
  {
    term: 'ethernet',
    definition:
      'The most common wired technology for local area networks. It carries data in frames between devices on the same link.',
  },
  {
    term: 'wi-fi',
    definition:
      'A wireless technology that uses radio waves to connect devices to a local network.',
  },
  {
    term: 'ip address',
    definition:
      'A numerical label assigned to a device on a network. Routers use it to forward packets toward the destination network.',
  },
  {
    term: 'domain name system',
    definition:
      'A system that translates human-readable domain names into IP addresses by querying a hierarchy of name servers.',
  },
];

const lesson = {
  id: 'computer-networks',
  title: 'Computer Networks',
  kicker: 'How computers talk to each other',
  minutes: 18,
  replaces: 'science/computer-networks',
  story:
    'On 29 October 1969, UCLA student programmer Charley Kline tried to log in to a computer at the Stanford Research Institute. The command he typed was "login". The receiving machine crashed after the first two characters. The first two characters that actually crossed the new network were "lo". About an hour later, after adjustments, Kline tried again and logged in. That link between two computers is usually described as the start of the ARPANET, the network that grew into the Internet.',
  sections: [
    {
      heading: 'What a network is',
      body:
        'A [[computer network]] connects independent computers so they can share data, hardware and software. Without a network each computer works alone. With one, a computer can send a file to another, print through a shared printer, or reach a server in another building.\n\nThe Internet is the largest network of all. It links millions of smaller networks, and the rules it uses are called the Internet [[protocol]] suite. Most modern networks carry data as [[packet|packets]], and the process of choosing a path for each packet is called [[routing]].\n\nNetworks are usually sorted by size. A [[local area network|LAN]] covers a limited area. A [[wide area network|WAN]] covers a large area such as a city, a country or a whole continent.'
    },
    {
      heading: 'Local area networks',
      body:
        'A [[local area network|LAN]] connects computers and devices in a limited geography: a home, a school, an office building, or a few buildings close together. Wired LANs are most commonly built on [[ethernet|Ethernet]], and many homes also use wireless links such as [[wi-fi|Wi-Fi]].\n\nInside a wired LAN, a switch connects the cables. Wikipedia describes how a switch learns the MAC address of each connected device and keeps a table that maps addresses to ports. When a frame arrives, the switch sends it only to the port for the addressed device instead of broadcasting it to every port. This is why a switched LAN wastes less capacity than an older network built on hubs, and it is why two devices on the same switch can often talk at full speed at the same time.'
    },
    {
      heading: 'Wide area networks',
      body:
        'A [[wide area network|WAN]] covers a large geographic area, such as a city, a country or intercontinental distances. A WAN uses a communications channel that combines several kinds of media: telephone lines, cables and radio or airwaves. The Internet is the best-known WAN, and it joins millions of LANs and other networks.\n\nRouters glue these pieces together. A router receives a packet, reads the destination address in its header, and forwards the packet along a path toward that destination. Because different routers can make choices independently, a message can cross many networks owned by different organisations. No single device holds a complete map of the route.'
    },
    {
      heading: 'Packets and addressing',
      body:
        'Networks do not send a long message as one piece. They break it into [[packet|packets]]. A packet has two parts: a header with control information such as source and destination addresses, and a payload that carries the data.\n\nPackets are carried by store-and-forward switching. Each switch or router receives a packet, buffers it, and then forwards it. Because each packet is routed on its own, packets from one message can take different paths and even arrive out of order. Wikipedia notes that the destination can reassemble the message in the right order using sequence numbers in the packet headers. If a packet is lost, the transport protocol can ask for it again.\n\nEach device on an IP network has an [[ip address|IP address]]. Inside a local link, devices also have a hardware address called a MAC address. The link layer translates between the two, which is how a packet addressed to a distant computer can be handed to the next device on the local cable.'
    },
    {
      heading: 'A stack of protocols',
      body:
        'A [[protocol]] is a set of rules that determines how data is transmitted and received. The Internet uses a family of protocols called the Internet protocol suite, organised into four layers. Each layer has a specific job, and each layer depends on the service below it.\n\nThe link layer handles the physical network, such as Ethernet, and moves frames between devices on the same link. The internet layer, led by IP, defines IP addresses and decides how packets are routed between networks. The transport layer adds end-to-end services: TCP is connection-oriented and delivers a reliable byte stream, while UDP is connectionless and best-effort. The application layer holds the protocols that people use directly, such as HTTP for web pages and the Domain Name System for names.\n\nThe split matters because it keeps jobs separate. A web browser does not need to know whether the packet travels over copper, fibre or Wi-Fi. The physical link can change without rewriting the application. This layering is one reason the Internet could grow from a few university machines into a global system.'
    },
    {
      heading: 'TCP, UDP and the trade-off',
      body:
        'TCP and UDP illustrate a fundamental design choice. TCP numbers the bytes it sends, acknowledges what arrived, and retransmits what was lost, so the application sees an ordered stream that looks free of errors. That reliability costs time and header space.\n\nUDP does none of this. It sends each datagram once and leaves recovery to the application, which is acceptable for live video, voice or a short query where a late packet is useless anyway. Wikipedia notes that both TCP and UDP use checksums for error detection, but only TCP guarantees delivery in order.\n\nA simple rule of thumb: if losing a packet would leave a hole in the data, use TCP. If a lost packet can be ignored or replaced by the next one, UDP may be the better fit. A file download needs every byte. A live voice call would rather skip a missing moment than wait for a retransmission.'
    },
    {
      heading: 'Domain name system',
      body:
        'People remember names, not numbers. The [[domain name system|DNS]] translates a name such as openstax.org into an IP address that routers can use.\n\nWikipedia describes the lookup as a hierarchy. A resolver starts at one of the root name servers, which do not answer directly but refer the resolver to the servers for the top-level domain, such as .org. That server in turn refers the resolver to the authoritative server for the domain itself. When the answer comes back, the resolver caches it for a while so that a repeat lookup is nearly instant. The DNS top level is served by thirteen groups of root name servers, with copies distributed worldwide so that no single failure can break every lookup.'
    },
    {
      heading: 'A worked example: sending one web page',
      body:
        'When you type a name in a browser and press Enter, a chain of steps runs in order.\n\n1. The browser checks its cache for the IP address. If the address is missing, a DNS query runs: resolver, root server, top-level domain server, authoritative server, answer, and a cached copy for next time.\n2. The browser opens a connection to that address. With HTTPS, this is a TCP connection followed by a secure handshake. TCP agrees on starting sequence numbers and then guarantees that every byte arrives in order.\n3. The browser sends an HTTP GET request for the page.\n4. The server answers with data broken into packets. Each packet carries the destination address and is routed independently. Some packets may be lost and sent again by TCP.\n5. The browser reassembles the stream and renders the page.\n\nNo single device has a map of the whole route. Each router forwards one hop, the DNS keeps a short-lived memory of past answers, and TCP keeps track of what still needs to arrive. That division of work is what makes the system both large and manageable.'
    },
    {
      heading: 'What remains unknown and what changes',
      body:
        'The basic architecture has been stable for decades, but the traffic has changed. Video streaming, cloud services and machine learning create different traffic patterns from the file transfers the early Internet carried.\n\nOpen problems include routing that resists attack, fair sharing of wireless spectrum, energy use per gigabit, and the slow spread of new protocols such as IPv6. Network behaviour during large failures, natural disasters or attacks is also not fully captured by simple models. Details such as speeds and specific products date quickly.'
    },
    {
      heading: 'Career connections',
      body:
        'Network engineers design, build and troubleshoot networks. Cloud architects build systems that run on top of networks. Cybersecurity analysts defend networks against unauthorised access. Systems administrators keep users and machines connected.\n\nAll of these roles need the same foundation: how packets are addressed, how protocols open and close connections, and how name lookup works. The work combines hardware knowledge, software skills and calm problem-solving when something breaks at an inconvenient time.'
    },
  ],
  connections: [
    'Electricity and circuits: networks need power, and data signals ride on electrical or optical carriers.',
    'The Internet: the global network of networks is the real-world example of everything in this lesson.',
    'Cryptography: secure communication often runs on top of network protocols.',
  ],
  uncertainty:
    'Network behaviour in extreme conditions (wars, natural disasters, large-scale failures) is not fully covered by the standard textbook model. The fast pace of hardware and software change means some details will date quickly.',
  career:
    'Network engineer, cloud architect, cybersecurity analyst, system administrator. The work combines hardware knowledge, software skills and problem-solving under pressure.',
  sources: [
    {
      label: 'Wikipedia, "Computer network"',
      url: 'https://en.wikipedia.org/wiki/Computer_network',
    },
    {
      label: 'Wikipedia, "Internet protocol suite"',
      url: 'https://en.wikipedia.org/wiki/Internet_protocol_suite',
    },
    {
      label: 'Wikipedia, "Packet switching"',
      url: 'https://en.wikipedia.org/wiki/Packet_switching',
    },
    {
      label: 'Wikipedia, "Network switch"',
      url: 'https://en.wikipedia.org/wiki/Network_switch',
    },
    {
      label: 'Wikipedia, "Domain Name System"',
      url: 'https://en.wikipedia.org/wiki/Domain_Name_System',
    },
    {
      label: 'Wikipedia, "ARPANET"',
      url: 'https://en.wikipedia.org/wiki/ARPANET',
    },
  ],
};

export default lesson;
