import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PageMedia } from './entities/page-media.entity';
import { PageMediaService } from './page-media.service';
import { PageMediaController } from './page-media.controller';
import { BannerTextService } from './banner-text.service';
import { CmsContent } from '../cms_content/entities/cms_content.entity';
import { CmsGalleryDesign } from '../cms-gallery-design/entities/cms-gallery-design.entity';
import { CmsPage } from '../cms-pages/entities/cms-page.entity';


@Module({
    imports: [TypeOrmModule.forFeature([PageMedia, CmsContent, CmsGalleryDesign, CmsPage])],

  controllers: [PageMediaController],
   providers: [PageMediaService, BannerTextService],
  exports: [PageMediaService],
})
export class PageMediaModule {}
