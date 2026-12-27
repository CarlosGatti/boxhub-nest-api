import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCreateManyCreatedByInput } from './csp-porter-calendar-exception-create-many-created-by.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterCalendarExceptionCreateManyCreatedByInputEnvelope {

    @Field(() => [CspPorterCalendarExceptionCreateManyCreatedByInput], {nullable:false})
    @Type(() => CspPorterCalendarExceptionCreateManyCreatedByInput)
    data!: Array<CspPorterCalendarExceptionCreateManyCreatedByInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
