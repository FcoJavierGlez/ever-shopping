import { Module } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { FavoritesController } from './favorites.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Favorite } from './entities/favorite.entity';
import { AuthModule } from 'src/auth/auth.module';
import { ProductsModule } from 'src/products/products.module';

@Module({
  controllers: [FavoritesController],
  providers: [FavoritesService],
  imports: [
      TypeOrmModule.forFeature(
        [
          Favorite
        ]
      ),
      AuthModule,
      ProductsModule
    ],
    exports: [
      FavoritesModule
    ]
})
export class FavoritesModule {}
