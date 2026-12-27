import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspHousingDayroomOrThrowArgs {

    @Field(() => CspHousingDayroomWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>;
}
