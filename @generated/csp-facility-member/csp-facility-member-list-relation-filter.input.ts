import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityMemberWhereInput } from './csp-facility-member-where.input';

@InputType()
export class CspFacilityMemberListRelationFilter {

    @Field(() => CspFacilityMemberWhereInput, {nullable:true})
    every?: CspFacilityMemberWhereInput;

    @Field(() => CspFacilityMemberWhereInput, {nullable:true})
    some?: CspFacilityMemberWhereInput;

    @Field(() => CspFacilityMemberWhereInput, {nullable:true})
    none?: CspFacilityMemberWhereInput;
}
