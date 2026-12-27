import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingDayroomWhereInput } from './csp-housing-dayroom-where.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomUpdateWithoutTiersInput } from './csp-housing-dayroom-update-without-tiers.input';

@InputType()
export class CspHousingDayroomUpdateToOneWithWhereWithoutTiersInput {

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    @Type(() => CspHousingDayroomWhereInput)
    where?: CspHousingDayroomWhereInput;

    @Field(() => CspHousingDayroomUpdateWithoutTiersInput, {nullable:false})
    @Type(() => CspHousingDayroomUpdateWithoutTiersInput)
    data!: CspHousingDayroomUpdateWithoutTiersInput;
}
