import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionStatus } from './csp-schedule-revision-status.enum';

@InputType()
export class EnumCspScheduleRevisionStatusFieldUpdateOperationsInput {

    @Field(() => CspScheduleRevisionStatus, {nullable:true})
    set?: keyof typeof CspScheduleRevisionStatus;
}
