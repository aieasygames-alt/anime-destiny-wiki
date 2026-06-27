#!/usr/bin/env node
/**
 * Anime Destiny 数据转换脚本
 * 将提取的数据转换为 Astro Markdown 内容
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 配置路径
const DATA_DIR = path.resolve(__dirname, '../../data/extracted');
const CONTENT_DIR = path.resolve(__dirname, '../src/content');

// 创建内容目录
const CONTENT_DIRS = [
  path.join(CONTENT_DIR, 'codes'),
  path.join(CONTENT_DIR, 'tier-list'),
  path.join(CONTENT_DIR, 'units'),
  path.join(CONTENT_DIR, 'guides'),
  path.join(CONTENT_DIR, 'meta')
];

CONTENT_DIRS.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// 读取提取的数据
function readDataFile(filename) {
  const filePath = path.join(DATA_DIR, filename);
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content);
  }
  return null;
}

// 生成 Codes 页面
function generateCodesPage(codesData) {
  const activeCodes = codesData.active || [];
  const expiredCodes = codesData.expired || [];

  let activeCodeTable = '';
  for (const code of activeCodes) {
    const codeText = code.code || 'N/A';
    activeCodeTable += `| ${codeText} | ✅ Active | 2026-06-27 |\n`;
  }

  let expiredCodeTable = '';
  for (const code of expiredCodes) {
    const codeText = code.code || 'N/A';
    expiredCodeTable += `| ${codeText} | ❌ Expired |\n`;
  }

  return `---
title: "Anime Destiny Codes"
description: "Active codes for Anime Destiny Roblox - Get free gems, rewards, and items"
layout: '../../layouts/Layout.astro'
---

# Anime Destiny Codes

Latest active codes for **Anime Destiny** Roblox. Redeem these codes for free gems, rewards, and special items!

## Active Codes

| Code | Status | Last Updated |
|------|--------|--------------|
${activeCodeTable}
## Expired Codes

| Code | Status |
|------|--------|
${expiredCodeTable}
## How to Redeem Codes

1. Open **Anime Destiny** in Roblox
2. Find and click the **Codes** button (usually on the side menu)
3. Enter the code exactly as shown (case-sensitive)
4. Click **Redeem** to claim your rewards
5. Enjoy your free rewards!

## Code Rewards

Most codes provide:
- **Gems** - The premium currency for summoning
- **Rewards** - Special items and boosts
- **Materials** - Evolution and upgrade materials

## Tips

- Codes are **case-sensitive** - enter them exactly as shown
- Codes can **only be used once** per account
- New codes are released during **updates and events**
- Follow the official [Discord](https://discord.gg/animedestiny) for new codes

## Frequently Asked Questions

### How often are new codes released?
New codes are typically released during game updates, special events, and milestones.

### Why isn't my code working?
- Make sure you entered it correctly (case-sensitive)
- The code might have expired
- You may have already used it on your account

### Where can I find new codes?
- Official Discord server
- Game updates and patch notes
- Social media announcements

---

**Last Updated**: 2026-06-27
**Source**: Anime Destiny Official
`;
}

// 生成 Tier List 页面
function generateTierListPage(tierData) {
  const tiers = Object.entries(tierData);
  let tierContent = '';

  for (const [tier, units] of tiers) {
    if (Array.isArray(units) && units.length > 0 && units.length < 20) {
      tierContent += `## ${tier} Tier

`;
      const displayUnits = units.slice(0, 10);
      for (const unit of displayUnits) {
        tierContent += `### ${unit}

*Detailed stats and abilities coming soon*

---

`;
      }
    }
  }

  return `---
title: "Anime Destiny Tier List"
description: "Best units for story, bosses, and late game - Complete tier list rankings"
layout: '../../layouts/Layout.astro'
---

# Anime Destiny Unit Tier List

Complete tier list for **Anime Destiny** units. Rankings based on DPS, utility, and performance across all game modes.

## Tier Explanations

- **S Tier** - Meta DPS and essential utility units
- **A Tier** - Strong alternatives with specific uses
- **B Tier** - Usable with high investment
- **C Tier** - Beginner and early-game units
- **D Tier** - Temporary/filler units

${tierContent}
## Usage Tips

### Story Mode
- Prioritize **AOE units** for wave clearing
- **S Tier units** excel in story progression
- **C Tier units** are good for beginners

### Boss Challenges
- **Single-target DPS** is essential
- **Shield breakers** are crucial
- **Shadow Monarch synergy** teams work best

### Endless Mode
- **Summon damage** units excel
- **DoT (Damage over Time)** is valuable
- **High investment** units shine here

## Tier Movement

Units can move between tiers based on:
- Game balance updates
- New unit releases
- Meta shifts
- Community testing

---

**Last Updated**: 2026-06-27
**Based on**: Community testing and game data
`;
}

// 生成 Guides 页面
function generateGuidesPage(pageData) {
  return `---
title: "Anime Destiny Beginner Guide"
description: "Complete beginner guide for Anime Destiny - From codes to story stages"
layout: '../../layouts/Layout.astro'
---

# Anime Destiny Beginner Guide

Welcome to **Anime Destiny**! This guide covers everything you need to know from day one.

## Getting Started

### 1. Redeem Codes First
Before spending any gems, redeem all active codes to get free resources. Check our [Codes page](/codes) for the latest codes.

### 2. Complete Story Stages
Story stages provide:
- **Gems** - Premium currency
- **Materials** - Evolution resources
- **Experience** - Unit levels
- **Rewards** - Special items

### 3. Understand Unit Rarities

**Mythic (Highest)**
- Best stats and abilities
- Hard to obtain
- End-game power

**Legendary**
- Strong units
- Good investment
- Mid-game viable

**Epic/Rare**
- Early-game units
- Temporary filler
- Upgrade when possible

## Summon Strategy

### Gems Management
- **Don't spend all gems** on one banner
- **Wait for rate-up** banners
- **Check pity system** before summoning
- **Save 10+ pulls** for better rates

### Auto Roll Feature
- **Free to use** (no gem cost)
- **Auto-rolls** available daily
- **Use for guaranteed units**
- **Resets daily**

## Traits System

### Understanding Traits
Traits affect unit performance:
- **Blood** - Boss damage, crit scaling
- **Dark** - Shadow Monarch synergy
- **Anti-Magic** - Shield breaker
- **Poison** - DoT DPS

### Reroll Strategy
Priority for trait rerolls:
1. **Damage traits** (Blood, Dark)
2. **Utility traits** (Anti-Magic, Freeze)
3. **Synergy traits** (Match your team)
4. **Save rerolls** for best units

## Evolution System

### Upgrade Materials
- **Story stages** - Basic materials
- **Boss challenges** - Advanced materials
- **Endless mode** - Rare materials
- **Events** - Special materials

### Evolution Path
1. **Level up** unit to max
2. **Collect materials**
3. **Evolve** to next tier
4. **Unlock abilities**
5. **Repeat** for final form

## Team Building

### Basic Team Composition
- **2-3 DPS** units
- **1 Support** unit
- **1 Utility** unit

### Advanced Strategies
- **Element synergy** matters
- **Trait combinations** boost damage
- **Positioning** affects performance
- **Team bonuses** exist

## Game Modes

### Story Mode
- **Progression focus**
- **Farm materials**
- **Level up units**
- **Unlock features**

### Boss Challenges
- **High difficulty**
- **Best rewards**
- **Requires strategy**
- **Team composition key**

### Endless Trials
- **Infinite waves**
- **Leaderboard ranks**
- **Ultimate test**
- **Best units only**

## Tips for New Players

### Do's ✅
- **Use codes** first
- **Complete story** regularly
- **Save gems** for good banners
- **Level diverse** units
- **Join Discord** for updates

### Don'ts ❌
- **Don't spend gems** impulsively
- **Don't ignore** traits
- **Don't neglect** story progression
- **Don't evolve** too early
- **Don't skip** daily rewards

## Next Steps

After completing this guide:
1. Check our [Tier List](/tier-list) for best units
2. Learn about [Traits](#traits-system)
3. Study [Evolution](#evolution-system)
4. Practice in [Story Mode](#game-modes)

---

**Last Updated**: 2026-06-27
**Guide Level**: Beginner
**Next**: Advanced Strategy Guide
`;
}

// 主函数
function main() {
  console.log('Starting data conversion...\n');

  try {
    // 读取数据
    const codesData = readDataFile('codes_detailed.json');
    const tierData = readDataFile('tier_list_detailed.json');
    const pageData = readDataFile('complete_page_data.json');

    if (!codesData || !tierData || !pageData) {
      console.error('Error: Required data files not found');
      console.error('Please run the data extraction first');
      process.exit(1);
    }

    // 生成页面
    console.log('Generating Codes page...');
    fs.writeFileSync(
      path.join(CONTENT_DIR, 'codes', 'index.md'),
      generateCodesPage(codesData)
    );

    console.log('Generating Tier List page...');
    fs.writeFileSync(
      path.join(CONTENT_DIR, 'tier-list', 'index.md'),
      generateTierListPage(tierData)
    );

    console.log('Generating Beginner Guide page...');
    fs.writeFileSync(
      path.join(CONTENT_DIR, 'guides', 'beginner.md'),
      generateGuidesPage(pageData)
    );

    console.log('\n✅ Data conversion completed!');
    console.log('\nGenerated pages:');
    console.log('- src/content/codes/index.md');
    console.log('- src/content/tier-list/index.md');
    console.log('- src/content/guides/beginner.md');

  } catch (error) {
    console.error('Error during conversion:', error);
    process.exit(1);
  }
}

// 运行脚本
main();
