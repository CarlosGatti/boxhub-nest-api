import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspOperationsAuditEventsInput } from './user-update-without-csp-operations-audit-events.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspOperationsAuditEventsInput } from './user-create-without-csp-operations-audit-events.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspOperationsAuditEventsInput {

    @Field(() => UserUpdateWithoutCspOperationsAuditEventsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspOperationsAuditEventsInput)
    update!: UserUpdateWithoutCspOperationsAuditEventsInput;

    @Field(() => UserCreateWithoutCspOperationsAuditEventsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspOperationsAuditEventsInput)
    create!: UserCreateWithoutCspOperationsAuditEventsInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
