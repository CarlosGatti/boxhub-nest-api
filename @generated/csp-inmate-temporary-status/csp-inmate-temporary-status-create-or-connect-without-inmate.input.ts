import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateTemporaryStatusWhereUniqueInput } from './csp-inmate-temporary-status-where-unique.input';
import { Type } from 'class-transformer';
import { CspInmateTemporaryStatusCreateWithoutInmateInput } from './csp-inmate-temporary-status-create-without-inmate.input';

@InputType()
export class CspInmateTemporaryStatusCreateOrConnectWithoutInmateInput {

    @Field(() => CspInmateTemporaryStatusWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>;

    @Field(() => CspInmateTemporaryStatusCreateWithoutInmateInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusCreateWithoutInmateInput)
    create!: CspInmateTemporaryStatusCreateWithoutInmateInput;
}
