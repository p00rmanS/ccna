import { l3EtherchannelSvi, ospfv3, stormRaGuard } from './routing-l2';
import { aaaAnsible, agenticAiPrompts, ansibleCommands, secureFileTransfer, verifyTools } from './ops';

/** Each new lesson with the lesson it follows in the curriculum. */
export const V2_PLACED = [
  { after: 'ospf-deep-dive', bundle: ospfv3 },
  { after: 'dai', bundle: stormRaGuard },
  { after: 'etherchannel-deep-dive', bundle: l3EtherchannelSvi },
  { after: 'ai-ml-network-ops', bundle: agenticAiPrompts },
  { after: 'tftp-ftp', bundle: secureFileTransfer },
  { after: 'troubleshooting-method', bundle: verifyTools },
  { after: 'aaa', bundle: aaaAnsible },
  { after: 'ansible-terraform', bundle: ansibleCommands },
];

export const V2_BUNDLES = V2_PLACED.map((p) => p.bundle);
