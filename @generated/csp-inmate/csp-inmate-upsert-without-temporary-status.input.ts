import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateUpdateWithoutTemporaryStatusInput } from './csp-inmate-update-without-temporary-status.input';
import { Type } from 'class-transformer';
import { CspInmateCreateWithoutTemporaryStatusInput } from './csp-inmate-create-without-temporary-status.input';
import { CspInmateWhereInput } from './csp-inmate-where.input';

@InputType()
export class CspInmateUpsertWithoutTemporaryStatusInput {

    @Field(() => CspInmateUpdateWithoutTemporaryStatusInput, {nullable:false})
    @Type(() => CspInmateUpdateWithoutTemporaryStatusInput)
    update!: CspInmateUpdateWithoutTemporaryStatusInput;

    @Field(() => CspInmateCreateWithoutTemporaryStatusInput, {nullable:false})
    @Type(() => CspInmateCreateWithoutTemporaryStatusInput)
    create!: CspInmateCreateWithoutTemporaryStatusInput;

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;
}
