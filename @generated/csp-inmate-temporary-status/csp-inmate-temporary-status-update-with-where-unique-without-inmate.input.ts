import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateTemporaryStatusWhereUniqueInput } from './csp-inmate-temporary-status-where-unique.input';
import { Type } from 'class-transformer';
import { CspInmateTemporaryStatusUpdateWithoutInmateInput } from './csp-inmate-temporary-status-update-without-inmate.input';

@InputType()
export class CspInmateTemporaryStatusUpdateWithWhereUniqueWithoutInmateInput {

    @Field(() => CspInmateTemporaryStatusWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>;

    @Field(() => CspInmateTemporaryStatusUpdateWithoutInmateInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusUpdateWithoutInmateInput)
    data!: CspInmateTemporaryStatusUpdateWithoutInmateInput;
}
