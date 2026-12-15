// ================================
// Mindustry 行星模板
// 基于绿帽子协会会长的希莱姆.js 修改，包含详细注释
// ================================

// 导入必要的模块（根据实际需求调整）
// const lib = require("lib"); // 如果需要使用lib库

// ================================
// 1. 行星基础定义
// ================================

// 创建新行星
// 参数：行星名称, 围绕的行星（太阳为Planets.sun）, 太阳系位置, 半径
const 模板行星 = new Planet("模板行星", Planets.sun, 1, 4);

// 设置网格加载器（使用六边形网格，参数为行星对象和网格大小）
模板行星.meshLoader = prov(() => new HexMesh(模板行星, 7));

// ================================
// 2. 行星生成器配置
// ================================

// 颜色辅助函数
function color(c) {
    return Color.valueOf(c);
}

// 扩展行星生成器（基于Serpulo生成器）
模板行星.generator = extend(SerpuloPlanetGenerator, {
    // 地形颜色数组（用于噪声生成）
    arr: [
        color("FFFFFF"), // 颜色1
        color("FFFFFF"), // 颜色2
        color("FFFFFF"), // 颜色3
        color("FFFFFF"), // 颜色4
        color("FFFFFF"), // 颜色5
        // 可添加更多颜色...
    ],
    
    // 获取地形颜色方法
    getColor(position) {
        // 噪声函数封装
        const noise = (amount, a, b, c) => {
            return Simplex.noise3d(this.seed + amount, a, b, c, position.x, position.y, position.z);
        };
        
        // 使用三个不同频率的噪声生成向量
        this.vec = new Vec3(
            noise(1, 16, 0.2, 8 / 3),  // 低频噪声
            noise(6, 72, 0.8, 9 / 2),  // 中频噪声
            noise(3, 2, 0.4, 3 / 2)    // 高频噪声
        );
        
        // 将噪声映射到颜色数组索引
        var amo = Mathf.round(Mathf.clamp(this.vec.x * this.arr.length, 0, this.arr.length - 1));
        
        // 返回对应颜色
        return Tmp.c1.set(this.arr[amo]);
    },
    
    // 获取默认核心（读取Base64编码的蓝图）
    getDefaultLoadout() {
        return Schematics.readBase64("bXNjaAF4nGNgYmBiZmDJS8xNZWB7tmDH0/3NDNwpqcXJRZkFJZn5eQwMDGw5iUmpOcUMTNGxjAwyz2bMfz6151nfoudbFulCqBcNrU/n73q+eiZQMSMDBAAAdBEhZg==");
    },
    
    // 是否允许着陆（true=允许，false=禁止）
    allowLanding(sector) {
        return false; // 示例：禁止着陆
    }
});

// ================================
// 3. 行星视觉与渲染属性
// ================================

模板行星.bloom = false;          // 是否启用泛光效果
模板行星.accessible = true;      // 是否可访问（在行星菜单显示）
模板行星.visible = true;         // 是否可见
模板行星.localizedName = "模板行星"; // 本地化名称（有翻译文件可省略）
模板行星.alwaysUnlocked = true;  // 是否始终解锁（无需研究）

// ================================
// 4. 行星物理与轨道属性
// ================================

模板行星.rotateTime = 1440;      // 一昼夜时间（秒）
模板行星.orbitRadius = 90;       // 公转轨道半径
模板行星.atmosphereRadIn = 0.05; // 大气层内半径
模板行星.atmosphereRadOut = 0.5; // 大气层外半径

// ================================
// 5. 行星环境与颜色
// ================================

模板行星.atmosphereColor = 模板行星.lightColor = Color.valueOf("2F333C"); // 大气/光照颜色
模板行星.defaultEnv = Env.spores | Env.terrestrial; // 默认环境（孢子+陆地）

// ================================
// 6. 游戏与逻辑设置
// ================================

模板行星.prebuildBase = false;   // 是否预建基地
模板行星.startSector = 0;        // 起始解锁的区块编号
模板行星.clearSectorOnLose = true; // 失败时重置区块存档

// 隐藏物品示例（取消注释以启用）
// 模板行星.hiddenItems.addAll(
//     Items.scrap, Items.copper, Items.lead,
//     Items.coal, Items.plastanium, Items.titanium
// );

// ================================
// 7. 自定义核心方块（可选）
// ================================

const 自定义核心 = extend(CoreBlock, "自定义核心", {
    // 方块属性配置...
});

自定义核心.category = Category.logic; // 分类：逻辑
模板行星.defaultCore = 自定义核心; // 设为行星默认核心

// 导出核心方块
exports.自定义核心 = 自定义核心;

// ================================
// 8. 预设区块配置
// ================================

// 创建第一个区块预设
const sector1 = new SectorPreset("初始区域", 模板行星, 0);
sector1.description = "这里是起始区域描述..."; // 区域描述
sector1.difficulty = 1;                     // 难度（1-10）
sector1.alwaysUnlocked = true;              // 是否无需解锁
sector1.addStartingItems = true;            // 是否添加起始资源
sector1.captureWave = 9;                    // 占领所需波次
sector1.localizedName = "初始区域";         // 本地化名称

// 创建第二个区块预设示例
const sector2 = new SectorPreset("进阶区域", 模板行星, 1);
sector2.description = "挑战性区域，有更多敌人...";
sector2.difficulty = 3;
sector2.alwaysUnlocked = false;             // 需要解锁
sector2.addStartingItems = false;           // 不添加起始资源
sector2.captureWave = 15;
sector2.localizedName = "进阶区域";

// ================================
// 9. 导出定义
// ================================

// 导出行星
exports.模板行星 = 模板行星;

// 导出区块预设
exports.sector1 = sector1;
exports.sector2 = sector2;

// ================================
// 使用说明：
// 1. 修改"模板行星"为你的行星名称
// 2. 调整颜色数组arr中的颜色值
// 3. 根据需要修改行星属性值
// 4. 调整噪声参数以获得不同的地形效果
// 5. 准备Base64蓝图或使用默认
// 6. 配置区块预设数量和属性
// ================================