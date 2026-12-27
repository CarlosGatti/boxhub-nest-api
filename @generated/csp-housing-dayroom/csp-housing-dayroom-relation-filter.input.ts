import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingDayroomWhereInput } from './csp-housing-dayroom-where.input';

@InputType()
export class CspHousingDayroomRelationFilter {

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    is?: CspHousingDayroomWhereInput;

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    isNot?: CspHousingDayroomWhereInput;
}
