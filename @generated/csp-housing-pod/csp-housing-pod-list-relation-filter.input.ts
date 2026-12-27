import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodWhereInput } from './csp-housing-pod-where.input';

@InputType()
export class CspHousingPodListRelationFilter {

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    every?: CspHousingPodWhereInput;

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    some?: CspHousingPodWhereInput;

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    none?: CspHousingPodWhereInput;
}
