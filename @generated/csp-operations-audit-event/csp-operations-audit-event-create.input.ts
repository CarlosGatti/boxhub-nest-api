import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspOperationsFacilityCreateNestedOneWithoutAuditEventsInput } from '../csp-operations-facility/csp-operations-facility-create-nested-one-without-audit-events.input';
import { UserCreateNestedOneWithoutCspOperationsAuditEventsInput } from '../user/user-create-nested-one-without-csp-operations-audit-events.input';
import { Type } from 'class-transformer';

@InputType()
export class CspOperationsAuditEventCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    action!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    payload?: any;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => CspOperationsFacilityCreateNestedOneWithoutAuditEventsInput, {nullable:false})
    facility!: CspOperationsFacilityCreateNestedOneWithoutAuditEventsInput;

    @Field(() => UserCreateNestedOneWithoutCspOperationsAuditEventsInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutCspOperationsAuditEventsInput)
    actor!: UserCreateNestedOneWithoutCspOperationsAuditEventsInput;
}
