import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { UserCreateNestedOneWithoutCspScheduleAuditEventsInput } from '../user/user-create-nested-one-without-csp-schedule-audit-events.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAuditEventCreateWithoutRevisionInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    action!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    payload?: any;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => UserCreateNestedOneWithoutCspScheduleAuditEventsInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutCspScheduleAuditEventsInput)
    actor!: UserCreateNestedOneWithoutCspScheduleAuditEventsInput;
}
