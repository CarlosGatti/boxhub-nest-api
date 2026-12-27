import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionScalarWhereInput } from './csp-porter-calendar-exception-scalar-where.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionUpdateManyMutationInput } from './csp-porter-calendar-exception-update-many-mutation.input';

@InputType()
export class CspPorterCalendarExceptionUpdateManyWithWhereWithoutCreatedByInput {

    @Field(() => CspPorterCalendarExceptionScalarWhereInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionScalarWhereInput)
    where!: CspPorterCalendarExceptionScalarWhereInput;

    @Field(() => CspPorterCalendarExceptionUpdateManyMutationInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionUpdateManyMutationInput)
    data!: CspPorterCalendarExceptionUpdateManyMutationInput;
}
