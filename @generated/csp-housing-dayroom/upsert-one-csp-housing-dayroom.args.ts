import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomCreateInput } from './csp-housing-dayroom-create.input';
import { CspHousingDayroomUpdateInput } from './csp-housing-dayroom-update.input';

@ArgsType()
export class UpsertOneCspHousingDayroomArgs {

    @Field(() => CspHousingDayroomWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>;

    @Field(() => CspHousingDayroomCreateInput, {nullable:false})
    @Type(() => CspHousingDayroomCreateInput)
    create!: CspHousingDayroomCreateInput;

    @Field(() => CspHousingDayroomUpdateInput, {nullable:false})
    @Type(() => CspHousingDayroomUpdateInput)
    update!: CspHousingDayroomUpdateInput;
}
