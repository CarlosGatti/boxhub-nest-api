import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodWhereInput } from './csp-housing-pod-where.input';

@InputType()
export class CspHousingPodRelationFilter {

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    is?: CspHousingPodWhereInput;

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    isNot?: CspHousingPodWhereInput;
}
