import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateManyCreatedByInput } from './csp-schedule-revision-create-many-created-by.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleRevisionCreateManyCreatedByInputEnvelope {

    @Field(() => [CspScheduleRevisionCreateManyCreatedByInput], {nullable:false})
    @Type(() => CspScheduleRevisionCreateManyCreatedByInput)
    data!: Array<CspScheduleRevisionCreateManyCreatedByInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
