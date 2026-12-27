import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateTemporaryStatusWhereUniqueInput } from './csp-inmate-temporary-status-where-unique.input';
import { Type } from 'class-transformer';
import { CspInmateTemporaryStatusCreateInput } from './csp-inmate-temporary-status-create.input';
import { CspInmateTemporaryStatusUpdateInput } from './csp-inmate-temporary-status-update.input';

@ArgsType()
export class UpsertOneCspInmateTemporaryStatusArgs {

    @Field(() => CspInmateTemporaryStatusWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>;

    @Field(() => CspInmateTemporaryStatusCreateInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusCreateInput)
    create!: CspInmateTemporaryStatusCreateInput;

    @Field(() => CspInmateTemporaryStatusUpdateInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusUpdateInput)
    update!: CspInmateTemporaryStatusUpdateInput;
}
