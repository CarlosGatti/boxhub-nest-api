import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspOperationsAuditEventsInput } from './user-update-without-csp-operations-audit-events.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspOperationsAuditEventsInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspOperationsAuditEventsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspOperationsAuditEventsInput)
    data!: UserUpdateWithoutCspOperationsAuditEventsInput;
}
