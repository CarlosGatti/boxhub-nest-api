import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

const DEFINED_APP_CODE = 'DEFINED';

@Injectable()
export class DefinedAppHttpGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const user = req.user as { apps?: string[] } | undefined;

    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    const apps = user.apps ?? [];
    if (!Array.isArray(apps) || !apps.includes(DEFINED_APP_CODE)) {
      throw new ForbiddenException(
        `Access denied: User does not have access to ${DEFINED_APP_CODE}`,
      );
    }

    return true;
  }
}
