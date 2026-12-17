import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspScheduleRevisionCreateNestedOneWithoutAuditEventsInput } from '../csp-schedule-revision/csp-schedule-revision-create-nested-one-without-audit-events.input';

@InputType()
export class CspScheduleAuditEventCreateWithoutActorInput {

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
}
