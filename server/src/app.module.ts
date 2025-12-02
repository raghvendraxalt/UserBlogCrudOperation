// import { Module } from '@nestjs/common';
// import { ConfigModule, ConfigService } from '@nestjs/config';
// import configuration from './config/configuration';
// import { TypeOrmModule } from '@nestjs/typeorm';

// import { UsersModule } from './users/users.module';
// import { AuthModule } from './auth/auth.module';
// import { BlogsModule } from './blogs/blogs.module';

// @Module({
//   imports: [
//     // Load .env globally
//     ConfigModule.forRoot({
//       isGlobal: true,
//       load: [configuration],
//     }),

//     // Database connection with debug logs
//     TypeOrmModule.forRootAsync({
//       imports: [ConfigModule],
//       inject: [ConfigService],
//       useFactory: (config: ConfigService) => {
//         // DEBUG LOGS (IMPORTANT)
//         console.log('------------------- ENV DEBUG -------------------');
//         console.log('DB HOST      =', config.get('database.host'));
//         console.log('DB PORT      =', config.get('database.port'));
//         console.log('DB USERNAME  =', config.get('database.username'));
//         console.log('DB PASSWORD  =', config.get('database.password'));
//         console.log('DB NAME      =', config.get('database.name'));
//         console.log('-------------------------------------------------');

//         return {
//           type: 'postgres',
//           host: config.get('database.host'),
//           port: config.get<number>('database.port'),
//           username: config.get('database.username'),
//           password: config.get<string>('database.password'),
//           database: config.get('database.name'),

//           autoLoadEntities: true,
//           synchronize: true, // good for development only
//         };
//       },
//     }),

//     UsersModule,
//     AuthModule,
//     BlogsModule,
//   ],
// })
// export class AppModule {}


import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './config/configuration';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BlogsModule } from './blogs/blogs.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => {
        const conf = cfg.get('database');
        return {
          type: 'postgres',
          host: conf.host,
          port: conf.port,
          username: conf.username,
          password: conf.password,
          database: conf.database,
          entities: [__dirname + '/**/*.entity{.ts,.js}'],
          synchronize: conf.synchronize ?? false,
          logging: conf.logging ?? false,
        } as any;
      },
    }),
    AuthModule,
    UsersModule,
    BlogsModule,
  ],
})
export class AppModule {}
