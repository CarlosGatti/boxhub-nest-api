import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspOperationsAuditEventsInput } from './user-create-without-csp-operations-audit-events.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspOperationsAuditEventsInput } from './user-create-or-connect-without-csp-operations-audit-events.input';
import { UserUpsertWithoutCspOperationsAuditEventsInput } from './user-upsert-without-csp-operations-audit-events.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutCspOperationsAuditEventsInput } from './user-update-to-one-with-where-without-csp-operations-audit-events.input';

@InputType()
export class UserUpdateOneRequiredWithoutCspOperationsAuditEventsNestedInput {

    @Field(() => UserCreateWithoutCspOperationsAuditEventsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspOperationsAuditEventsInput)
    create?: UserCreateWithoutCspOperationsAuditEventsInput;

    @Field(() => UserCreateOrConnectWithoutCspOperationsAuditEventsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspOperationsAuditEventsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspOperationsAuditEventsInput;

    @Field(() => UserUpsertWithoutCspOperationsAuditEventsInput, {nullable:true})
    @Type(() => UserUpsertWithoutCspOperationsAuditEventsInput)
    upsert?: UserUpsertWithoutCspOperationsAuditEventsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutCspOperationsAuditEventsInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutCspOperationsAuditEventsInput)
    update?: UserUpdateToOneWithWhereWithoutCspOperationsAuditEventsInput;
}
