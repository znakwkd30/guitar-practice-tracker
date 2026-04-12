import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaOrmService } from '../../orm/services/prisma-orm.service';
import { IGoogleProfile } from '../interfaces/google.profile';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaOrmService,
    private readonly jwtService: JwtService,
  ) {}

  async findOrCreateUser(profile: IGoogleProfile) {
    const { provider, providerId, email, name, avatar } = profile;

    const account = await this.prisma.account.findUnique({
      where: {
        provider_providerId: {
          provider,
          providerId,
        },
      },
      include: {
        user: true,
      },
    });

    if (!account) {
      return this.prisma.user.create({
        data: {
          email,
          name,
          avatar,
          accounts: {
            create: {
              provider,
              providerId,
              accessToken: profile.accessToken,
              refreshToken: profile.refreshToken,
            },
          },
        },
      });
    }

    return account.user;
  }

  generateAccessToken(user: any) {
    return this.jwtService.sign({
      sub: user.id,
      email: user.email,
    });
  }
}
