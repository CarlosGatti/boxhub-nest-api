import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateManyParentRevisionInput } from './csp-schedule-revision-create-many-parent-revision.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleRevisionCreateManyParentRevisionInputEnvelope {

    @Field(() => [CspScheduleRevisionCreateManyParentRevisionInput], {nullable:false})
    @Type(() => CspScheduleRevisionCreateManyParentRevisionInput)
    data!: Array<CspScheduleRevisionCreateManyParentRevisionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
