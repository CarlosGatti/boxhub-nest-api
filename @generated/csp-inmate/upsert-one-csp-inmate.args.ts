import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { Type } from 'class-transformer';
import { CspInmateCreateInput } from './csp-inmate-create.input';
import { CspInmateUpdateInput } from './csp-inmate-update.input';

@ArgsType()
export class UpsertOneCspInmateArgs {

    @Field(() => CspInmateWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateCreateInput, {nullable:false})
    @Type(() => CspInmateCreateInput)
    create!: CspInmateCreateInput;

    @Field(() => CspInmateUpdateInput, {nullable:false})
    @Type(() => CspInmateUpdateInput)
    update!: CspInmateUpdateInput;
}
