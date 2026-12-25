export const REQUIRED_KEYS = [
  "fw_status",
  "wk_expm1_builtin",
  "wk_JSFunction_m_function",
  "wk_POP_RDI_RET",
  "wk_POP_RSI_RET",
  "wk_POP_RDX_RET",
  "wk_POP_RCX_RET",
  "wk_POP_RAX_RET",
  "wk_POP_R8_RET",
  "wk_POP_R9_RET",
  "wk_LEAVE_RET",
  "wk_MOV_QWORD_PTR_RDI_RAX_RET",
  "wk_MOV_RDI_RSI_30_CALL",
  "wk_POP_RAX_MOV_RAX_JMP_18",
  "wk_PUSH_RBP_MOV_RBP_RSP_10",
  "wk_MOV_RDI_RAX_8_CALL_20",
  "wk_MOV_RDX_RAX_18_CALL_10",
  "wk_PUSH_RDX_POP_RSP_RET",
  "pivot_view_sp",
  "wk_ArrayBuffer_m_impl",
  "wk_ArrayBuffer_m_contents_m_data",
  "wk___imp___error",
  "k__error",
  "k_scan_stage1",
  "k_scan_stage2",
  "k_evf_cv",
  "k_sysent_661",
  "k_jmp_rsi",
];

// Keep original export names so js/jb.js imports never break,
// while pointing every path strictly to GoldHEN.
export const GOLDHEN_BIN = "bin/goldhen.bin";
export const GOLDHEN_1402_BIN = "bin/goldhen_1402.bin";
export const GOLDHEN_1404_BIN = "bin/goldhen_1404.bin";
export const HEN_BIN = "bin/goldhen.bin";
export const HEN_1404_BIN = "bin/goldhen_1404.bin";

export const OPTIONAL_KEYS = [
  "k_stubs",
  "wk___imp_pthread_create",
  "k_pthread_create",
  "kpatch",
  "payload",
  "alias_of",
  "k_idt_rsvd",
  "wk___imp_memcmp",
  "k_pause_mutex_internal",
];

export const PS4 = {};

PS4["14.04"] = {
  fw_status:
    "state=14.04-goldhen shares=14.00-userland " +
    "webkit=byte-identical-to-13.50/14.00/14.02 " +
    "kernel=afunix+01_fire_bh (js/chain_afunix.js + js/stages/) " +
    "payload=goldhen_1404.bin",
  payload: GOLDHEN_1404_BIN,
  wk_expm1_builtin: 0x2586880,
  wk_JSFunction_m_function: 0x28,
  wk_POP_RDI_RET: 0x5c480,
  wk_POP_RSI_RET: 0x6e45e,
  wk_POP_RDX_RET: 0x12c5ba,
  wk_POP_RCX_RET: 0x1bade,
  wk_POP_RAX_RET: 0x10504,
  wk_POP_R8_RET: 0x9b311,
  wk_POP_R9_RET: 0x1dcfb1,
  wk_LEAVE_RET: 0x182f7,
  wk_MOV_QWORD_PTR_RDI_RAX_RET: 0x548b,
  wk_PUSH_RDX_POP_RSP_RET: 0x2abccaa,
  wk_MOV_RDI_RSI_30_CALL: 0x295f948,
  wk_POP_RAX_MOV_RAX_JMP_18: 0x1d989e3,
  wk_PUSH_RBP_MOV_RBP_RSP_10: 0x25bae0,
  wk_MOV_RDI_RAX_8_CALL_20: 0x4a0406,
  wk_MOV_RDX_RAX_18_CALL_10: 0x1ec3ada,
  pivot_view_sp: 0x38,
  wk_ArrayBuffer_m_impl: 0x10,
  wk_ArrayBuffer_m_contents_m_data: 0x10,
  wk___imp___error: 0x3cb8cc8,
  wk___imp_memcmp: 0x3cb8f90,
  wk___imp_pthread_create: 0x3cb9c00,
  k__error: 0x25e70,
  k_pthread_create: 0x214d0,
  k_pause_mutex_internal: 0x35d80,
  k_scan_stage1: 0x40000,
  k_scan_stage2: 0x60000,
  k_stubs: {
    3: 0x2c160, 4: 0x2b8c0, 5: 0x2b960, 6: 0x2d610,
    20: 0x2cb60, 23: 0x2b6e0, 24: 0x2d5d0, 25: 0x2b4c0,
    30: 0x2c9c0, 54: 0x2cfe0, 92: 0x2b640, 97: 0x2d040,
    98: 0x2b5e0, 104: 0x2d370, 105: 0x2b480, 106: 0x2d470,
    118: 0x2b2e0, 135: 0x2c270, 240: 0x2d4b0, 331: 0x2c6a0,
    432: 0x2b500, 466: 0x2cc60, 487: 0x2ba70, 488: 0x2bd00,
    538: 0x2b420, 539: 0x2b4e0, 544: 0x2bea0, 545: 0x2ca20,
    632: 0x2d080, 633: 0x2d830, 662: 0x2cca0, 663: 0x2c3d0,
    664: 0x2d730, 666: 0x2d530, 669: 0x2bde0,
  },
  k_evf_cv: 0,
  k_sysent_661: 0x110a760,
  k_jmp_rsi: 0x170b46,
  kpatch: null,
};

export function offsetsFor(uaString) {
  const m = (uaString || "").match(/PlayStation\s+4[\/ ](\d+)\.(\d+)/);
  if (!m) return { key: null, off: null };

  const key = m[1] + "." + parseInt(m[2], 16).toString(16).padStart(2, "0");
  const off = PS4[key] || null;

  if (off) {
    off.payload = key === "14.04" ? GOLDHEN_1404_BIN : GOLDHEN_BIN;
  }

  return { key, off };
}
