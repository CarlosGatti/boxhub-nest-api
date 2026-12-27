import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingDayroomUpdateWithoutTiersInput } from './csp-housing-dayroom-update-without-tiers.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomCreateWithoutTiersInput } from './csp-housing-dayroom-create-without-tiers.input';
import { CspHousingDayroomWhereInput } from './csp-housing-dayroom-where.input';

@InputType()
export class CspHousingDayroomUpsertWithoutTiersInput {

    @Field(() => CspHousingDayroomUpdateWithoutTiersInput, {nullable:false})
    @Type(() => CspHousingDayroomUpdateWithoutTiersInput)
    update!: CspHousingDayroomUpdateWithoutTiersInput;

    @Field(() => CspHousingDayroomCreateWithoutTiersInput, {nullable:false})
    @Type(() => CspHousingDayroomCreateWithoutTiersInput)
    create!: CspHousingDayroomCreateWithoutTiersInput;

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    @Type(() => CspHousingDayroomWhereInput)
    where?: CspHousingDayroomWhereInput;
}
