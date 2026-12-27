import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusUpdateInput } from './csp-inmate-temporary-status-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspInmateTemporaryStatusWhereUniqueInput } from './csp-inmate-temporary-status-where-unique.input';

@ArgsType()
export class UpdateOneCspInmateTemporaryStatusArgs {

    @Field(() => CspInmateTemporaryStatusUpdateInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusUpdateInput)
    data!: CspInmateTemporaryStatusUpdateInput;

    @Field(() => CspInmateTemporaryStatusWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>;
}
