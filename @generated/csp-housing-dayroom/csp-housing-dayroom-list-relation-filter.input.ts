import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingDayroomWhereInput } from './csp-housing-dayroom-where.input';

@InputType()
export class CspHousingDayroomListRelationFilter {

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    every?: CspHousingDayroomWhereInput;

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    some?: CspHousingDayroomWhereInput;

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    none?: CspHousingDayroomWhereInput;
}
