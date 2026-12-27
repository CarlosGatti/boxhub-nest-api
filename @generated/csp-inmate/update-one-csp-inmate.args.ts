import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateUpdateInput } from './csp-inmate-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';

@ArgsType()
export class UpdateOneCspInmateArgs {

    @Field(() => CspInmateUpdateInput, {nullable:false})
    @Type(() => CspInmateUpdateInput)
    data!: CspInmateUpdateInput;

    @Field(() => CspInmateWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;
}
