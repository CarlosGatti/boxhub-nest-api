import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspOperationsAuditEventsInput } from './user-create-without-csp-operations-audit-events.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspOperationsAuditEventsInput } from './user-create-or-connect-without-csp-operations-audit-events.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspOperationsAuditEventsInput {

    @Field(() => UserCreateWithoutCspOperationsAuditEventsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspOperationsAuditEventsInput)
    create?: UserCreateWithoutCspOperationsAuditEventsInput;

    @Field(() => UserCreateOrConnectWithoutCspOperationsAuditEventsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspOperationsAuditEventsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspOperationsAuditEventsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
