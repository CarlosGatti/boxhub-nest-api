import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspScheduleRevisionCreateNestedOneWithoutAuditEventsInput } from '../csp-schedule-revision/csp-schedule-revision-create-nested-one-without-audit-events.input';
import { UserCreateNestedOneWithoutCspScheduleAuditEventsInput } from '../user/user-create-nested-one-without-csp-schedule-audit-events.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAuditEventCreateInput {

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

    @Field(() => CspScheduleRevisionCreateNestedOneWithoutAuditEventsInput, {nullable:true})
    revision?: CspScheduleRevisionCreateNestedOneWithoutAuditEventsInput;

    @Field(() => UserCreateNestedOneWithoutCspScheduleAuditEventsInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutCspScheduleAuditEventsInput)
    actor!: UserCreateNestedOneWithoutCspScheduleAuditEventsInput;
}
