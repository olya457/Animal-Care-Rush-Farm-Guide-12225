#import <React/RCTViewManager.h>
#import <React/RCTView.h>
#import <UIKit/UIKit.h>

@interface FarmRegionView : RCTView
@property (nonatomic, copy) RCTDirectEventBlock onRegionsChange;
@property (nonatomic, strong) NSDictionary *lastReport;
@end

@implementation FarmRegionView
- (void)setOnRegionsChange:(RCTDirectEventBlock)onRegionsChange {
  _onRegionsChange = [onRegionsChange copy];
  self.lastReport = nil;
  [self setNeedsLayout];
}
- (void)didMoveToWindow {
  [super didMoveToWindow];
  [self setNeedsLayout];
}
- (void)layoutSubviews {
  [super layoutSubviews];
  [self reportRegions];
}
- (void)updateProperties {
  if (@available(iOS 26.0, *)) {
    [super updateProperties];
    [self reportRegions];
  }
}
- (void)reportRegions {
  if (!self.window || !self.onRegionsChange) { return; }
  NSMutableArray *regions = [NSMutableArray array];
  if (@available(iOS 27.1, *)) {
    NSArray *kinds = @[[UIViewReservedRegionKind divisionRegionKind], [UIViewReservedRegionKind occlusionRegionKind]];
    for (NSUInteger index = 0; index < kinds.count; index++) {
      for (UIViewReservedRegion *region in [self reservedRegionsOfKind:kinds[index]]) {
        if (!region.isActive) { continue; }
        CGRect rect = CGRectIntersection(self.bounds, region.frame);
        if (CGRectIsNull(rect) || CGRectIsEmpty(rect)) { continue; }
        [regions addObject:@{@"kind":index == 0 ? @"division" : @"occlusion", @"x":@(rect.origin.x), @"y":@(rect.origin.y), @"width":@(rect.size.width), @"height":@(rect.size.height)}];
      }
    }
  }
  NSDictionary *report = @{@"regions":regions, @"width":@(self.bounds.size.width), @"height":@(self.bounds.size.height)};
  if (![report isEqualToDictionary:self.lastReport]) {
    self.lastReport = report;
    self.onRegionsChange(report);
  }
}
@end

@interface FarmRegionObserverManager : RCTViewManager
@end
@implementation FarmRegionObserverManager
RCT_EXPORT_MODULE(FarmRegionObserver)
RCT_EXPORT_VIEW_PROPERTY(onRegionsChange, RCTDirectEventBlock)
- (UIView *)view { return [FarmRegionView new]; }
@end
