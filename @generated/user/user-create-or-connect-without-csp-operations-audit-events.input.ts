import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspOperationsAuditEventsInput } from './user-create-without-csp-operations-audit-events.input';

@InputType()
export class UserCreateOrConnectWithoutCspOperationsAuditEventsInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspOperationsAuditEventsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspOperationsAuditEventsInput)
    create!: UserCreateWithoutCspOperationsAuditEventsInput;
}
