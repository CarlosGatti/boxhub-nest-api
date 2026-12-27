import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateWhereInput } from './csp-inmate-where.input';
import { Type } from 'class-transformer';
import { CspInmateUpdateWithoutTemporaryStatusInput } from './csp-inmate-update-without-temporary-status.input';

@InputType()
export class CspInmateUpdateToOneWithWhereWithoutTemporaryStatusInput {

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;

    @Field(() => CspInmateUpdateWithoutTemporaryStatusInput, {nullable:false})
    @Type(() => CspInmateUpdateWithoutTemporaryStatusInput)
    data!: CspInmateUpdateWithoutTemporaryStatusInput;
}
