import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityRelationFilter {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    is?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    isNot?: CspOperationsFacilityWhereInput;
}
